Create a new git commit for all uncommitted changes.

1. Inspect the working tree first:
   - Run `git status`
   - Run `git diff HEAD`
   - Run `git status --porcelain`

2. Stage all modified and untracked files that are part of this work.

3. Write a single atomic commit message (one commit = one logical change) that follows the Conventional Commits standard:
   - Format: `<type>: <short summary>`
   - Optional format: `<type>(<scope>): <short summary>`
   - Use the imperative mood
   - Keep the summary concise and specific
   - Commit only one logical change per commit
   - Do not mix unrelated changes (e.g., feature + refactor + formatting)
   - If multiple concerns exist, split them into separate commits
   - Each commit should be independently understandable and reversible

4. Choose the most appropriate commit type based on the changes:
   - `feat`: a new feature
   - `fix`: a bug fix
   - `docs`: documentation only
   - `refactor`: code change that is neither a feature nor a fix
   - `test`: adding or updating tests
   - `chore`: maintenance or tooling
   - `perf`: performance improvement
   - `build`: build system or dependencies
   - `ci`: CI/CD configuration
   - `style`: formatting only, no logic changes

5. Create the commit.

Do not use vague messages such as `update stuff` or `misc fixes`.
Prefer messages like:

- `feat: add user activity summary panel`
- `fix(auth): handle expired session token`
- `docs: clarify local setup steps`
- `refactor(api): simplify webhook parser`
