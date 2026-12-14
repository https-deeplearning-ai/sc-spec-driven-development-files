---
name: changelog
description: Maintains CHANGELOG.md in the project root with date headings, commit bullets, and the GitHub username of the author. Use when the user manually invokes the changelog skill, asks to update the changelog, or wants to record changes before merging.
disable-model-invocation: true
---

# Changelog

Keep `CHANGELOG.md` in the project root. Invoke this skill manually before merging.

## Format

```markdown
# Changelog

## 2026-12-14

- Implement the Phase 1 project shell with a shared layout and stylesheet (author: jvluv11)
- Initialize AgentClinic project structure and specs (author: jvluv11)
```

- One `# Changelog` title at the top
- Date headings as `## YYYY-MM-DD`, newest first
- One bullet per commit under the date it was made
- Each bullet includes the GitHub username of the author as `(author: <username>)`

## Author

Record the GitHub username, not the git display name.

1. Read the current GitHub username with `gh api user --jq .login`.
2. For commits by the current git user, use that current GitHub username as the author.
3. For other commits, use the GitHub username from the commit when it can be determined, such as a `users.noreply.github.com` address.
4. If no GitHub username is available, fall back to the commit author name.

## Workflow

1. Run the script from the AgentClinic project root (`my-agentclinic` when working in this repository):

```bash
python3 changelog/scripts/changelog.py
```

2. The script handles both cases:
   - **No CHANGELOG.md:** reads git history and writes headings for each date, with a bullet for each commit on that date, including the author
   - **CHANGELOG.md exists:** adds commits that are not already recorded, under the matching date heading, including the author

3. Review the generated bullets, edit wording if needed, and leave `CHANGELOG.md` ready to include in the merge.

## Notes

- The project root is the directory that contains `CHANGELOG.md`, or `my-agentclinic` when that application directory is present
- Commit subjects come from `git log`; clean them up after generation if needed
- Re-running the skill when nothing new has been committed leaves the file unchanged
- Existing bullets without an author are treated as the same change when matching later updates
