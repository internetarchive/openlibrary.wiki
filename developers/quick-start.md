---
order: 1
---

# Quick Start

**Estimated time:** 45-90 minutes
**Difficulty:** Beginner-friendly
**Prerequisites:** Git and Docker installed (see below!)

This guide will take you from zero to making your first contribution to Open Library. It's designed for developers who want to jump in and start contributing quickly, without getting overwhelmed by details.

> [!TIP]
> Need help? Join our [weekly community calls](/everyone/community-call.md) (Tues @ 9am PT) or [request a Slack invite](https://openlibrary.org/volunteer).

## 📋 What You'll Learn

By end of this guide, you'll know how to:

1. Set up your development environment with Docker
2. Understand the basics of Git workflow
3. Find and select a good first issue
4. Make a small code change
5. Test your changes locally
6. Submit your first pull request

Let's get started!

## 🎬 Step 0: Get Oriented (15 minutes)

Before we dive into code, let's understand what Open Library is and how it works.

### Watch the Quick Tour (10 min)

This 10-minute video will help you understand the service you'll be contributing to:

> [Quick Public Tour of Open Library](https://archive.org/embed/openlibrary-tour-2020/openlibrary.ogv)

### Review Community Guidelines (5 min)

Please review our [Code of Conduct](https://github.com/internetarchive/openlibrary/blob/master/CODE_OF_CONDUCT.md). We're committed to creating a safe, inclusive environment for all contributors.

## 🐋 Step 1: Set Up Your Environment (20-30 minutes)

### Prerequisites

Install these tools first: [Docker](https://docs.docker.com/get-docker/), [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git), [pre-commit](https://pre-commit.com/#install)

Check that they’re installed:

```bash
docker -v && git -v && pre-commit --version
```

If this command shows a version number for each, you’re all set.

> [!TIP]
> **Docker Desktop Settings:** After installing Docker Desktop, we recommend allocating at least 4GB of RAM (8GB is better) in Docker Desktop → Settings → Resources to prevent memory issues during development.

### 1.1 Clone the Open Library Repository (5 min)

<!-- TODO: Streamline this by suggesting to use gh cli -->

Now let's get the Open Library code onto your computer.

#### Step 1: Fork the repository

1. Go to [https://github.com/internetarchive/openlibrary](https://github.com/internetarchive/openlibrary)
2. Click the "Fork" button in the top-right corner
3. This creates a copy of the repo under your GitHub account

#### Step 2: Clone your fork

```sh
# Replace YOUR_USERNAME with your GitHub username
git clone git@github.com:YOUR_USERNAME/openlibrary.git
cd openlibrary
```

> [!IMPORTANT]
> Use `git@` (SSH) not `https://` - otherwise git submodules won't work properly. If you cloned with https by mistake, [fix it here](/developers/tools/git.md#modifying-a-repository-that-was-incorrectly-cloned-using-https-or-is-missing-the-infogami-module).

#### Step 3: Verify submodules are loaded

```sh
# These commands populate the infogami submodule
git submodule init
git submodule sync
git submodule update
```

### 1.2 Build and Run Open Library (10-15 min)

Time to get Open Library running locally!

**Build the project:**

```sh
# From the openlibrary directory (where compose.yaml is)
docker compose build
```

> [!WARNING]
> **Windows users:** If the build fails with errors about "no such file or directory" or Python scripts won't run, you may need to fix line endings and symlinks first. See [Fix line endings and symlinks for Windows](/developers/tools/git.md#fix-line-endings-symlinks-and-git-submodules-only-for-windows-users-not-using-a-linux-vm).

> [!NOTE]
> This can take 15-30 minutes on older hardware. If it times out or fails, just run the command again.

**Start the application:**

```sh
# Start in background mode
docker compose up -d
```

**Enable hot-reload for CSS/JS (optional but recommended):**

In a new terminal, run:

```sh
docker compose run --rm home npm run watch
```

> [!NOTE]
> **Windows users (Docker Desktop):** Please use `docker compose run --rm home npm run watch-polling` for hot-reload of CSS/JS for faster development.

**Verify it's working:**

1. Wait until you see logs repeating every few seconds like:

   ```log
   infobase_1 | 172.19.0.5:45716 - "HTTP/1.1 GET /openlibrary.org/log/2023-02-16:0" - 200 OK
   ```

2. Open your browser to: <http://localhost:8080>

3. You should see the Open Library homepage with "development version" in the banner

**Congratulations!** 🎉 You now have Open Library running locally.

## 🔧 Step 2: Understand the Git Workflow (15 minutes)

You don't need to be a Git expert to contribute. Here's what you need to know for your first PR.

### The Basic Git Flow

When contributing, you'll follow this pattern:

```text
1. Create a branch for your work
2. Make your changes
3. Test your changes locally
4. Commit your changes
5. Push your branch to your fork
6. Open a pull request
```

### Add the Upstream Repository

This lets you stay in sync with the official Open Library repository:

```sh
# Add the main repo as a remote called "upstream"
git remote add upstream https://github.com/internetarchive/openlibrary.git

# Verify it was added
git remote -v
```

You should see both `origin` (your fork) and `upstream` (the official repo).

### Create Your First Branch

Let's create a branch for your first contribution. We use a consistent branch naming convention that includes the issue number and a brief description:

```sh
# Ensure you're on the main branch
git switch master

# Pull latest changes from upstream
git pull upstream master

# Create a new branch with issue number and description
# Format: issue-number/type/brief-description
# Example: git switch -c 123/fix/broken-login-button
git switch -c 123/fix/broken-login-button
```

> [!TIP]
> Branch naming convention: `issue-number/type/brief-description`
>
> - Types include: `fix`, `feature`, `refactor`, `docs`, `test`
> - This helps track your work and links branches to issues

## 🎯 Step 3: Find Your First Issue (15 minutes)

Now let's find a good issue to work on.

### Good First Issues

We've curated issues specifically for new contributors:

**[Browse Good First Issues](https://github.com/internetarchive/openlibrary/issues?q=is%3Aissue+is%3Aopen+-linked%3Apr+label%3A%22Good+First+Issue%22+no%3Aassignee)**

**When choosing an issue:**

- ✅ Pick one that's **not assigned** to anyone
- ✅ Look for issues labeled with a programming language you know (Python, JavaScript, CSS, etc.)
- ✅ Check that the issue has been active recently (no stale issues)
- ❌ Don't pick issues someone else is actively working on

### Request to Be Assigned

Found an issue you want to work on? Comment on it:

```text
Hi! I'd like to work on this issue. I'm a new contributor and this looks like a good place to start.

My understanding of the issue:
[Briefly summarize the problem in your own words]

My proposed approach:
[Explain how you think you'll fix it]

I plan to modify:
[Mention any files or areas you think you'll touch]

Questions:
[Any clarifying questions you have]
```

> [!TIP]
> This shows you've read and understood the issue. Maintainers are more likely to assign issues to contributors who demonstrate understanding.

## ✏️ Step 4: Make Your Changes (varies by issue)

This step depends on the issue you're working on. Here are some general tips:

### Finding Relevant Files

Need to find where something is in the codebase? Use your code editor's search feature:

**Search in your IDE:**

- **VS Code:** Press `Shift + Command + F` (Mac) or `Ctrl + Shift + F` (Windows/Linux) to search all files
- **WebStorm / PyCharm:** Press `Shift + Shift` twice and type "Find in Files"
- **Other editors:** Look for "Find in Files" or "Search in Project" in your editor's menu

**What to search for:**

- Function or class names
- Text that appears on the page (in templates)
- Variable names
- Error messages

### Making Your Changes

1. **Edit files** using your preferred code editor (VS Code, Vim, etc.)
2. **Test locally** as you go
3. **Check your work** - run the app and verify your changes work as expected

**For frontend changes:**

- Refresh your browser at <http://localhost:8080>
- Changes to HTML templates usually show immediately
- For CSS/JS changes, start the watch process (see Step 1.2) for faster development with hot-reload

**For backend changes:**

- The web server auto-reloads when Python files change
- Check the console output for errors

## 🧪 Step 5: Test Your Changes (10 minutes)

Before submitting, make sure your changes work correctly.

### Manual Testing

1. Run Open Library locally: `docker compose up` (if not already running)
2. Navigate to the page or feature you modified
3. Test the specific behavior described in the issue
4. Try to break it - what edge cases exist?

### Run Automated Tests

We have automated tests to catch common issues:

```sh
# Run all tests
docker compose run --rm home make test

# Run tests for a specific file
docker compose run --rm home pytest openlibrary/plugins/somepath/tests/test_file.py
```

> [!NOTE]
> If tests fail, you'll need to fix them before submitting your PR.

### Run Pre-commit Checks

Pre-commit hooks automatically check for code quality issues:

```sh
# Run pre-commit on staged files
pre-commit run

# Run on specific files
pre-commit run --files path/to/file.py
```

## 📝 Step 6: Commit Your Changes (5 minutes)

Time to save your work!

### Stage and Commit Your Changes

```sh
# See what files have changed
git status

# Add the files you've changed
git add path/to/changed_file.py
# Or add all changes:
git add .

# Commit with a descriptive message
git commit -m "Fix: add typehints for coverstore"
```

## 🚀 Step 7: Push and Create a Pull Request (10 minutes)

### Push Your Branch to GitHub

```sh
# Push your branch to your fork
# Replace with your actual branch name from Step 2
git push origin 123/fix/broken-login-button

# If the branch already exists remotely:
git push origin -u 123/fix/broken-login-button
```

### Create Your Pull Request

1. Go to your fork on GitHub: `https://github.com/YOUR_USERNAME/openlibrary`
2. You should see a banner asking to create a pull request
3. Click "Compare & pull request"
4. Fill out the PR template
5. Click "Create pull request"

### What Happens Next?

1. **Automated checks** will run (tests, linting, etc.)
2. **Reviewers** will look at your changes
3. **Feedback** may be requested - don't worry, this is normal!
4. **Address feedback** by making more commits to your branch
5. **Get merged!** 🎉

> [!TIP]
>
> - Be responsive to reviewer feedback
> - Ask questions if you don't understand a request
> - It's okay if it takes multiple iterations to get merged

## 🎉 Congratulations

You've just made your first contribution to Open Library!

### ⭐ Star Our Repository

If you find Open Library valuable, please consider [starring our repository on GitHub](https://github.com/internetarchive/openlibrary) to help others discover the project!

Here's what to do next:

### Keep Contributing

- Look for more [Good First Issues](https://github.com/internetarchive/openlibrary/issues?q=is%3Aissue+is%3Aopen+-linked%3Apr+label%3A%22Good+First+Issue%22+no%3Aassignee)
- Try different areas: frontend, backend, data, testing
- Attend [weekly community calls](/everyone/community-call.md)

### Continue Learning

- [Git Workflow](/developers/tools/git.md) - Day-to-day branch, rebase, and PR update workflow
- [Testing Guide](/developers/tools/testing.md) - Run targeted tests before pushing
- [Pre-Commit Guide](/developers/tools/pre-commit.md) - Lint and formatting checks used in CI
- [Frontend Guide](/developers/frontend/frontend-guide.md) - UI templates, CSS, JavaScript, and components
- [Backend Guide](/developers/backend/index.md) - Current backend stack and migration context
- [Data Importing Guide](/advanced/developers-guide-to-data-importing.md) - Operational import paths and caveats
- [Lifecycle of a Network Request](/developers/misc/the-lifecycle-of-a-network-request.md) - End-to-end request flow through Open Library
- [Coding Recipes](/developers/misc/coding-recipes.md) - Common implementation patterns

### Join the Community

- [Request a Slack invite](https://openlibrary.org/volunteer) for real-time help
- [Weekly Community Calls](/everyone/community-call.md) - Meet other contributors
- [Volunteer for a Fellowship](/everyone/fellowships.md) - Deep-dive project with mentorship

## 🆘 Troubleshooting

### Docker Won't Start

**Problem:** `docker compose up` fails with errors

**Try these:**

1. Make sure you're in the openlibrary directory (where `compose.yaml` is)
2. Stop and remove containers: `docker compose down && docker compose rm -v`
3. Try again: `docker compose up`
4. If that fails, try a full reset (see below)

**Full Reset (nuclear option):**

```sh
# Stop everything
docker compose down

# Rebuild without cache
docker compose build --pull --no-cache

# Remove old containers and images
docker container prune --filter label="com.docker.compose.project=openlibrary" --force
docker image prune --filter label="com.docker.compose.project=openlibrary" --force

# Remove volumes (wipes database)
docker volume rm openlibrary_ol-build openlibrary_ol-nodemodules openlibrary_ol-postgres openlibrary_ol-vendor openlibrary_solr-data openlibrary_solr-updater-data

# Start fresh
docker compose up
```

### Out of Memory Error

**Problem:** `OSError: [Errno 12] Cannot allocate memory`

**Solution:** Increase Docker's allocated memory:

- Docker Desktop → Settings → Resources → Advanced
- Set memory to at least 4GB (8GB recommended)
- Add swap space: 2GB minimum

> [!TIP]
> For more Docker troubleshooting, see the [Docker Guide](/developers/tools/docker.md).

### Can't Access localhost:8080

**Problem:** Browser won't connect to <http://localhost:8080>

**Try these:**

1. Verify containers are running: `docker ps`
2. Check logs: `docker compose logs web`
3. Restart containers: `docker compose restart`
4. Wait 30-60 seconds and try again

### Submodules Not Found

**Problem:** `No module named 'infogami'` error

**Solution:**

```sh
git submodule init
git submodule sync
git submodule update
```

### Git Permission Denied

**Problem:** `Permission denied (publickey)` when cloning

**Solution:** Set up SSH keys:

1. [Generate SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent)
2. [Add SSH key to GitHub account](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account)
3. Re-clone using SSH: `git clone git@github.com:YOUR_USERNAME/openlibrary.git`

## 💡 Tips for Success

- **Start small:** Pick a simple issue for your first contribution
- **Ask for help:** Don't hesitate to ask questions in Slack or on issues
- **Learn by doing:** The best way to understand is to make changes and see what breaks
- **Read existing code:** Look at similar changes in the codebase
- **Be patient:** Code review may take a few days
- **Celebrate!** Every contribution, no matter how small, helps improve Open Library

**Ready to make a difference? Let's build a better library, together!** 📚✨
