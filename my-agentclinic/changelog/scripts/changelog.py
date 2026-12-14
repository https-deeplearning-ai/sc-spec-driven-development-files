#!/usr/bin/env python3
"""Maintain CHANGELOG.md from git commit history."""

from __future__ import annotations

import re
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

AUTHOR_SUFFIX = re.compile(r"\s+\(author: [^)]+\)$")
NOREPLY_USER = re.compile(
    r"^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$", re.IGNORECASE
)


def project_root() -> Path:
    cwd = Path.cwd()
    if (cwd / "package.json").exists() and (cwd / "specs").exists():
        return cwd
    candidate = cwd / "my-agentclinic"
    if candidate.is_dir():
        return candidate
    return cwd


def run_git(*args: str) -> str:
    result = subprocess.run(
        ["git", *args],
        capture_output=True,
        text=True,
        check=True,
    )
    return result.stdout.strip()


def current_github_username() -> str | None:
    try:
        result = subprocess.run(
            ["gh", "api", "user", "--jq", ".login"],
            capture_output=True,
            text=True,
            check=True,
        )
    except (subprocess.CalledProcessError, FileNotFoundError):
        return None
    login = result.stdout.strip()
    return login or None


def github_username_from_email(email: str) -> str | None:
    match = NOREPLY_USER.match(email.strip())
    if match:
        return match.group(1)
    return None


def resolve_author(name: str, email: str, current_login: str | None) -> str:
    git_name = run_git("config", "--get", "user.name")
    git_email = run_git("config", "--get", "user.email")
    is_current_user = (git_email and email == git_email) or (
        git_name and name == git_name
    )
    if is_current_user and current_login:
        return current_login
    from_email = github_username_from_email(email)
    if from_email:
        return from_email
    if current_login and is_current_user:
        return current_login
    return name or current_login or "unknown"


def format_entry(subject: str, author: str) -> str:
    return f"{subject} (author: {author})"


def subject_key(entry: str) -> str:
    return AUTHOR_SUFFIX.sub("", entry).strip()


def git_log() -> dict[str, list[str]]:
    result = subprocess.run(
        ["git", "log", "--format=%ad|%an|%ae|%s", "--date=short"],
        capture_output=True,
        text=True,
        check=True,
    )
    current_login = current_github_username()
    by_date: dict[str, list[str]] = defaultdict(list)
    for line in result.stdout.strip().splitlines():
        parts = line.split("|", 3)
        if len(parts) != 4:
            continue
        date, name, email, subject = (part.strip() for part in parts)
        author = resolve_author(name, email, current_login)
        by_date[date].append(format_entry(subject, author))
    return by_date


def recorded_subjects(text: str) -> set[str]:
    subjects: set[str] = set()
    for line in text.splitlines():
        if line.startswith("- "):
            subjects.add(subject_key(line[2:].strip()))
    return subjects


def render_sections(by_date: dict[str, list[str]]) -> str:
    lines: list[str] = []
    for date in sorted(by_date, reverse=True):
        lines.append(f"## {date}")
        lines.append("")
        for entry in by_date[date]:
            lines.append(f"- {entry}")
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def parse_changelog(text: str) -> tuple[str, dict[str, list[str]]]:
    title = "# Changelog"
    sections: dict[str, list[str]] = {}
    current: str | None = None
    for line in text.splitlines():
        if line.startswith("# ") and not line.startswith("## "):
            title = line
            continue
        if line.startswith("## "):
            current = line[3:].strip()
            sections.setdefault(current, [])
            continue
        if current and line.startswith("- "):
            sections[current].append(line[2:].strip())
    return title, sections


def write_changelog(path: Path, title: str, sections: dict[str, list[str]]) -> None:
    lines = [title, ""]
    for date in sorted(sections, reverse=True):
        lines.append(f"## {date}")
        lines.append("")
        for entry in sections[date]:
            lines.append(f"- {entry}")
        lines.append("")
    path.write_text("\n".join(lines).rstrip() + "\n")


def main() -> None:
    root = project_root()
    changelog = root / "CHANGELOG.md"
    by_date = git_log()

    if not by_date:
        print("No commits found — nothing to write.")
        sys.exit(0)

    if not changelog.exists():
        changelog.write_text("# Changelog\n\n" + render_sections(by_date))
        total = sum(len(items) for items in by_date.values())
        print(
            f"Created {changelog} with {total} entries across {len(by_date)} date(s)."
        )
        return

    title, sections = parse_changelog(changelog.read_text())
    existing = recorded_subjects(changelog.read_text())
    added = 0
    for date, entries in by_date.items():
        sections.setdefault(date, [])
        present = {subject_key(item) for item in sections[date]}
        for entry in entries:
            key = subject_key(entry)
            if key not in existing and key not in present:
                sections[date].append(entry)
                existing.add(key)
                present.add(key)
                added += 1

    if added == 0:
        print("No new commits since last entry — CHANGELOG.md is up to date.")
        sys.exit(0)

    write_changelog(changelog, title, sections)
    print(f"Added {added} new entries to {changelog}.")


if __name__ == "__main__":
    main()
