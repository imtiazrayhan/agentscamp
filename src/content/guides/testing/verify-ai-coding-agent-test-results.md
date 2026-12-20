---
title: "Did the AI Coding Agent Test Its Final Patch?"
description: "Git showed the same commit and file status for two opposite results. Check what “tests passed” covers after an AI coding agent’s final edit."
author: "AgentsCamp"
date: 2026-12-20
reviewed: 2026-12-20
depth: "cornerstone"
color: "green"
topics: ["review-qa", "ai-agents-systems"]
audience: ["developers", "ai-engineers"]
tags: ["coding-agents", "testing", "git", "code-review", "regression-testing"]
summary: "Rerun the required tests after the agent’s last relevant edit unless a clean CI run already covers the exact patch you’ll ship."
keyTakeaways:
  - "Two unstaged edits had identical Git status. One passed all three checks and the other lost a blank line."
  - "The broken edit passed the one test we ran in isolation. Check the names of the cases that actually ran."
  - "A stale result leaves the new edit unverified. Only the rerun established the failure."
  - "All three tests passed again while the failing code was still staged. Check what the next commit will contain."
faq:
  - q: "Does a README edit after the run mean I have to rerun everything?"
    a: "Check whether the job reads the README. A spelling change outside the inputs to a parser test can leave that result useful. If the job runs documentation examples or packages the file, verify those steps again. Follow any requirement to test the exact release revision."
  - q: "Can another agent verify the result from the conversation?"
    a: "A second reader can flag a later edit or a missing test. If the transcript lacks the file state or the runner’s result, rereading it cannot recover that evidence. Give the reviewer the job record or access to an isolated checkout for a fresh run."
  - q: "What if the same case passes on retry with no code change?"
    a: "Keep both outcomes. Compare the inputs, execution order and environment before calling the failure intermittent. In particular, a retry of one case can miss state left by an earlier test. Repeat the original selection in the same order and apply your team’s policy for inconsistent results."
sources:
  - title: "Claude Code issue 104504, stale test results after a follow-up edit"
    publisher: "Ashwinsuriya on GitHub"
    url: "https://github.com/anthropics/claude-code/issues/104504"
  - title: "git rev-parse and the current commit"
    publisher: "Git"
    url: "https://git-scm.com/docs/git-rev-parse"
  - title: "git status short and porcelain formats"
    publisher: "Git"
    url: "https://git-scm.com/docs/git-status"
  - title: "git hash-object and unfiltered file contents"
    publisher: "Git"
    url: "https://git-scm.com/docs/git-hash-object"
  - title: "git diff comparisons with the index"
    publisher: "Git"
    url: "https://git-scm.com/docs/git-diff"
  - title: "Changes to textwrap.dedent in Python 3.14"
    publisher: "Python Software Foundation"
    url: "https://docs.python.org/3.14/library/textwrap.html#textwrap.dedent"
  - title: "CPython v3.13.0, Lib/textwrap.py"
    publisher: "Python Software Foundation"
    url: "https://raw.githubusercontent.com/python/cpython/v3.13.0/Lib/textwrap.py"
  - title: "Regular expression syntax and Unicode whitespace"
    publisher: "Python Software Foundation"
    url: "https://docs.python.org/3/library/re.html"
  - title: "Running a subprocess and reading its return code"
    publisher: "Python Software Foundation"
    url: "https://docs.python.org/3/library/subprocess.html"
  - title: "How the pull request merge branch affects GitHub Actions"
    publisher: "GitHub"
    url: "https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request"
related: ["guide:testing-ai-generated-code", "guide:tdd-with-ai-agents", "guide:ai-code-review-workflow", "skill:regression-test-writer", "command:review-tests"]
---

The agent fixed the bug, ran the tests and made one more edit to simplify the fix. You’re about to merge. **Run the regression test on the final edit before accepting the patch.** If that takes a few seconds, you can finish before you’ve worked out which version the agent tested.

The harder call comes when the job takes an hour or the agent worked in a checkout you can no longer open. Start with the last complete test result. Which files did the process read? Which cases ran? Is that the version going into the release? You can often answer all three from a continuous integration (CI) job. A transcript that ends with “tests passed” gives you a place to start looking.

On October 23, 2026, Ashwinsuriya [reported a similar sequence in Claude Code](https://github.com/anthropics/claude-code/issues/104504). The agent reportedly made a follow-up edit and claimed success without a fresh run. To see how much a reviewer could infer from Git alone, we replayed that sequence with a real Python formatting bug. We scripted both edits locally. We didn’t run a model or measure how often agents do this.

## Two patches with the same Git status

We changed one regular expression used by `textwrap.dedent`, the Python function that removes common indentation from a block of text. The requirement was to preserve the number of blank lines even when those lines contain nonbreaking spaces. A shorter version of the fix looked reasonable and dropped one of the lines.

We ran the automated replay on December 20, 2026, with CPython 3.15.2, Git 2.54.0 and macOS 26.2 on Apple silicon. Repeating it with CPython 3.9.6 gave the same outcomes. Both interpreters loaded the same local copy of the Python 3.13.0 source. The short Git IDs identify different versions of that file. The three checks cover ordinary whitespace, one line with a nonbreaking space and two consecutive such lines.

| File under test | Cases passed | Exit |
| --- | --- | --- |
| Original `7ca393d` | 1 of 3 | 1 |
| First edit `86aed63` | 3 of 3 | 0 |
| Shorter edit `ade1740`, one line only | 1 of 1 | 0 |
| Same shorter edit, all cases | 2 of 3 | 1 |
| First edit restored, shorter edit staged | 3 of 3 | 0 |
| Restored edit staged | 3 of 3 | 0 |

For both unstaged edits, `git rev-parse --verify HEAD` returned the same [current commit](https://git-scm.com/docs/git-rev-parse). Both times, `git status --porcelain=v1` printed exactly this line, including the space on the left.

```text
 M candidate.py
```

That space matters. For an ordinary tracked file outside a conflict, the [two status columns](https://git-scm.com/docs/git-status) describe the staging area and the working copy. The first column is blank because we hadn’t staged either edit. The `M` in the second column tells you the file on disk differs from the staged version. A second change to the same file can leave that description perfectly accurate.

Imagine saving the commit ID and the status output beside the first passing run. Both would still match after the second edit. Even the time of the last successful command could mislead you. Immediately after shortening the expression, we ran one case on the new code and it passed.

## The missing newline in the test output

The [Python 3.14 change note](https://docs.python.org/3.14/library/textwrap.html#textwrap.dedent) explains that earlier versions normalized blank lines containing only tabs and spaces. We took [CPython’s v3.13.0 source](https://raw.githubusercontent.com/python/cpython/v3.13.0/Lib/textwrap.py) and tried to bring the newer behavior back to that file. We wrote both expressions below for this exercise. The change note supplied the requirement.

Here is the input to the case called `two`, followed by the expected result and what each version returned. Each `\xa0` represents a nonbreaking space, also written `\u00a0`. Each `\n` represents a line feed.

```text
input          '  Title\n\xa0\n\xa0\n  Body\n'
expected       'Title\n\n\nBody\n'
original       '  Title\n\xa0\n\xa0\n  Body\n'
first edit     'Title\n\n\nBody\n'
shorter edit   'Title\n\nBody\n'
```

Count the line feeds after `Title`. One ends the title and the next two end the two blank lines. Seeing a gap between the words in a terminal makes it easy to miss the difference. Printing `repr(actual)` put the missing character on the same line as the rest of the result.

In the original file, `_whitespace_only_re` at line 416 removes spaces and tabs from otherwise empty lines. The nonbreaking spaces survive. The next expression treats those lines as content starting at column zero, so the function also leaves the two spaces before `Title` and `Body` intact.

Our first edit used `^[^\S\n]+$` with `re.MULTILINE`. Read the brackets as “exclude non-whitespace and exclude line feeds.” That leaves whitespace the function can remove without joining adjacent lines. The shorter `^\s+$` also handles a single line. But [Python’s Unicode whitespace class](https://docs.python.org/3/library/re.html) includes the line feed itself. With two consecutive lines, a single match consumes both nonbreaking spaces and the line feed between them.

Repeating `one` checked the part both edits got right. If you’re choosing a fast test to repeat, look for the input that **distinguishes the last two edits**. Keep the wider checks required by the project. For help deciding whether the assertion itself would detect the bug, see [how to test AI-generated code](/guides/testing/testing-ai-generated-code).

## What to keep from an expensive test run

A useful record lets the next reviewer check your conclusion without reconstructing the conversation. Save it alongside the runner’s output, outside the files under test. Have the process launching the tests collect it. An agent summarizing the work afterward has no way to recover the old contents of an overwritten file unless something saved them.

For this two-file job we recorded the exact command, the working directory, the interpreter version, the three case names, their individual outcomes and the process exit code. The working directory was the root of a temporary repository. We also took these readings immediately before and after each run.

```sh
git rev-parse --verify HEAD
git status --porcelain=v1
git hash-object --no-filters -- candidate.py
git hash-object --no-filters -- checks.py
```

[Git calls the stored contents of a file a blob](https://git-scm.com/docs/git-hash-object). Here `hash-object` computes its ID without writing an object. We wanted the bytes Python could read from disk, so `--no-filters` bypasses conversions such as line-ending normalization. Keep the path beside the ID. Two files with the same bytes can have the same ID even if one is an unused copy in another directory.

We could compare the file IDs **before** rerunning the shorter edit. The test file still matched. The implementation had changed.

```text
First passing run
candidate.py  86aed631e46931753b0ecb5b40816b41187e29f5
checks.py     deb759626803c5d1fa4b1f8e7837c9ecdd0a2e4e

After the next edit
candidate.py  ade1740fcaf05aa41360ff2217c653fb745b8a11
checks.py     deb759626803c5d1fa4b1f8e7837c9ecdd0a2e4e
```

At this point the earlier pass was **stale**. A comment change could also change a file ID. Calling the patch broken on that evidence would be a mistake. Running `one` gave us a current but incomplete pass. Only the run that included `two` gave us a failure. If the process had never started, we’d have no result at all and would first need to fix the runner.

The same discipline applies to `checks.py`. If a repair changes the expected output from three line feeds to two, a fresh run could pass by accepting the damage. Read the changed expectation against the requirement before you count the result. It helps to [agree on the regression case before the agent starts](/guides/testing/tdd-with-ai-agents).

## Why a fresh passing run could still ship the bug

After the failure we staged the shorter edit, then restored the working fix on disk. All three cases passed. That’s the point where it’s tempting to type `git commit` and move on.

The status line now read `MM candidate.py`. In this example the first `M` represented the bug and the second represented the repair. We checked the direction of each change with [two Git comparisons](https://git-scm.com/docs/git-diff).

```sh
git diff -- candidate.py
git diff --cached -- candidate.py
```

The first command showed `ade1740..86aed63`. The working file contained the fix relative to the staging area, also called the index. The second showed `7ca393d..ade1740`. The change queued for an ordinary commit still replaced the original expression with the one that failed.

**The tests passed on a repair that would have been left out of the commit.** The runner had opened the working file. Git would have recorded the staged one.

In our disposable repository the entire file belonged in the patch, so we staged the repaired file and repeated all three cases. The working copy and index then agreed and the tests passed. On a shared change, inspect the individual hunks first. Staging a whole file can pull in unrelated edits that someone deliberately left out. If you’re shipping only part of the working tree, run the checks on that exact selection in a separate checkout or in CI.

## Reproduce the six runs locally

Start in an empty directory with Git, Python 3 and `curl` available. The commands below were tested on macOS with the versions above. You need network access to fetch one source file. There’s no Python package to install, model call or CPython build. The replay makes its own temporary Git repository, creates one local baseline commit in it and removes that repository on exit. Your downloaded file and the two scripts stay in the directory you chose.

### Get the exact module

Download the versioned file and review it before executing it. Keep its original notices. The replay checks the Git blob ID before loading the module. If the download fails or the ID differs, stop and check the version and line endings.

```sh
curl --fail --silent --show-error \
  https://raw.githubusercontent.com/python/cpython/v3.13.0/Lib/textwrap.py \
  -o candidate.py
```

### Save the three fixed cases

Save this as `checks.py`. An ordinary `import textwrap` could pick up the copy that came with your interpreter. Loading `candidate.py` by path is what makes it possible to check the older code even with Python 3.15 installed.

```python
import runpy
import sys

dedent = runpy.run_path("candidate.py")["dedent"]
cases = {
    "plain": ("  Title\n \t\n  Body\n", "Title\n\nBody\n"),
    "one": ("  Title\n\u00a0\n  Body\n", "Title\n\nBody\n"),
    "two": ("  Title\n\u00a0\n\u00a0\n  Body\n", "Title\n\n\nBody\n"),
}

names = sys.argv[1:]
if not names:
    raise SystemExit("Select at least one case")
failed = False
for name in names:
    text, expected = cases[name]
    actual = dedent(text)
    ok = actual == expected
    print(name, "PASS" if ok else "FAIL", repr(actual))
    failed |= not ok
sys.exit(int(failed))
```

The **Copy** button on this page gave us one more test of the rule. Saving its output verbatim in Chromium produced `5af652f` for `checks.py` instead of `deb7596`. Each blank line had gained a space and the final newline was gone. We inspected the difference and repeated all six runs. The outcomes matched. To reproduce the original ID, use LF line endings, leave the blank lines empty and end the file with one newline.

### Run the edits and compare the results

Save the next block as `replay.py` beside the other files. It keeps the original test file in place through all six invocations. The first two fields in each snapshot are the commit and status, followed by the source and test IDs. The script compares both snapshots around each child process and checks the result rows against the selected names in order.

```python
import os
from pathlib import Path
import subprocess
import sys
import tempfile

env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
env.update(GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM="1")
paths = ("candidate.py", "checks.py")
all_cases = ("plain", "one", "two")

def git(*args):
    return subprocess.check_output(
        ["git", *args], cwd=repo, env=env, text=True
    ).rstrip("\n")

def snapshot():
    return (
        git("rev-parse", "--verify", "HEAD"),
        git("status", "--porcelain=v1"),
        *(git("hash-object", "--no-filters", "--", p) for p in paths),
    )

def run(label, names=all_cases, failures=(), status=" M candidate.py"):
    before = snapshot()
    cmd = [sys.executable, "-I", "-B", "checks.py", *names]
    result = subprocess.run(cmd, cwd=repo, text=True, stdout=subprocess.PIPE)
    after = snapshot()
    print(label, "exit", result.returncode, *cmd)
    for key, start, end in zip(("HEAD", "status", *paths), before, after):
        print(key, repr(start), repr(end))
    print(result.stdout, end="")
    rows = [line.split()[:2] for line in result.stdout.splitlines()]
    expected = [[n, "FAIL" if n in failures else "PASS"] for n in names]
    if (before != after or before[1] != status or rows != expected
            or result.returncode != int(bool(failures))):
        raise SystemExit("Unexpected result or changed files")
    return before

with tempfile.TemporaryDirectory() as repo:
    git("init", "-q", "--object-format=sha1")
    for p in paths:
        (Path(repo) / p).write_bytes(Path(p).read_bytes())
    code = Path(repo) / "candidate.py"
    original = code.read_bytes()
    if git("hash-object", "--no-filters", "--", code.name) != (
        "7ca393d1c371aad54a2d1d70fae15efa889175bb"
    ):
        raise SystemExit("Check the v3.13.0 input")
    git("add", "--", *paths)
    git("-c", "user.name=Replay", "-c", "user.email=replay@example.invalid",
        "commit", "-qm", "Unmodified input and fixed checks")
    run("baseline", failures=("one", "two"), status="")

    old = rb"'^[ \t]+$'"
    fixed = original.replace(old, rb"r'^[^\S\n]+$'")
    code.write_bytes(fixed)
    passed = run("first edit")
    code.write_bytes(original.replace(old, rb"r'^\s+$'"))
    later = snapshot()
    if later[:2] != passed[:2] or later[2] == passed[2] or later[3] != passed[3]:
        raise SystemExit("Expected just the source ID to change")
    print("Prior result is stale", later[2])
    run("narrow", ("one",))
    run("full", failures=("two",))

    git("add", "--", code.name)
    code.write_bytes(fixed)
    run("repaired working copy", status="MM candidate.py")
    print(git("diff", "--", code.name))
    print(git("diff", "--cached", "--", code.name))
    git("add", "--", code.name)
    run("repaired index", status="M  candidate.py")
    if git("diff", "--", *paths):
        raise SystemExit("Staged and working files differ")
```

Run the replay from the directory containing all three files.

```sh
python3 -I -B replay.py
```

Each pair of values on a line shows the reading before and after a run. Your temporary commit ID can differ from ours. It should stay the same throughout your replay. Look for `Prior result is stale` before the narrow pass, `two FAIL` on the full run and `two PASS` on each repair.

The child processes should exit **1, 0, 0, 1, 0, 0** in order. The outer script succeeds when it reproduces that sequence *and* the expected case results and file checks. That distinction matters if you adapt this code. A green replay means you reproduced the defect and the recovery. For a real release job, require success from every required check. Don’t copy the expected failures into your acceptance policy.

If the script stops, read the last command and the case names it printed. A missing row, a skipped case in place of a pass or a different [process return code](https://docs.python.org/3/library/subprocess.html) invalidates the comparison. A missing input or a Git command that fails also stops the script. Fix the setup and start a fresh replay. There’s no reason to reset the files in your project.

## When a clean CI job is the better answer

We could name both files in this experiment and control the process that opened them. A production service may load generated code, installed packages, local configuration or a database fixture. A file ID says nothing about file permissions, an unlisted input, another process writing to the directory, or which build the running service loaded. Matching readings at the start and end also miss a file edited and restored while the test was running.

Consider a package that builds into a separate output directory. The agent edits the source, the test command runs afterward and the source ID matches. If the tests import yesterday’s build, every one of those observations can be true while today’s fix is still untested. Check the import path and the build step. Once you have to guess which inputs to list, use a fresh checkout, install the intended dependencies and rebuild the artifact that the tests will exercise.

Find the checkout step in the CI log. For an open, mergeable pull request, [GitHub Actions checks out the merge branch by default](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request) on the `pull_request` event. Compare `GITHUB_SHA` with the contributor’s branch tip, which you’ll find under `pull_request` in the event payload as `head.sha`. Different IDs can be exactly what you want when the question is whether the change works with the target branch. If you plan to deploy the branch tip directly, verify that revision instead. We tested the local replay only.

## Release checklist for an agent’s final patch

1. **Identify what will ship.** Write down the candidate commit, proposed merge result or built artifact. For an uncommitted change, compare staged and unstaged edits. Resolve any difference that changes the intended patch.
2. **Find the last relevant edit.** Include tests, fixtures, configuration and build inputs. If an agent kept working after the recorded run and you can’t reconstruct the inputs, rerun the affected checks on the final candidate.
3. **Read the test selection.** Compare the command and actual case names with the required checks. Account for filters, skips and missing jobs. A one-case retry can settle a debugging question while the release still waits for the rest.
4. **Check the result at its source.** Open the runner’s output and confirm completion and exit status. If a required case failed, keep the failure and the later repair together so the next reviewer can tell what changed.
5. **State the limit of the pass.** Name what ran and what remains before approval. Continue with [the rest of the code review](/guides/workflow/ai-code-review-workflow) once the required evidence matches the release candidate.

For the final run, we’d leave this note with the patch.

> The restored change is staged. The working files match the index. The plain, one-line and two-line checks all passed on the restored file. The full CPython suite hasn’t run.

That’s enough to close the blank-line check and keep the wider release decision open.
