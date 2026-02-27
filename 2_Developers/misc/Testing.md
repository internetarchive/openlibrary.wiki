# Testing Guide

This document provides comprehensive information about running and writing tests for the Open Library project, including automated tests, linting, and manual testing procedures.

## Running Automated Tests

Run all JavaScript and Python unit tests in a Docker container:

```bash
docker compose run --rm home make test
```

To run specific pytest files:

```bash
docker compose run --rm home pytest openlibrary/plugins/importapi/tests/test_import_validator.py
```

## Linting

Open Library uses automated linting to maintain code quality and consistency. The CI server automatically checks all pull requests for linting issues. To save time, you can run these checks locally before pushing your changes.

### Quick Reference

| Task                 | Command                                     |
| -------------------- | ------------------------------------------- |
| Run all linters      | `docker compose run --rm home make lint`    |
| Lint JavaScript only | `docker compose run --rm home npm run lint` |
| Lint Python only     | `docker compose run --rm home make lint`    |
| Run pre-commit hooks | `pre-commit run --all-files`                |
| Bypass pre-commit    | `git commit --no-verify`                    |

For details on setting up and troubleshooting pre-commit, see the [Pre-Commit Guide](https://docs.openlibrary.org/2_Developers/Pre-Commit.html).
