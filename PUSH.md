# Putting this repository on GitHub

Jordan does steps A, B and D (they touch his GitHub account). The Coordinator does step C.
Do them in order. Each step says exactly where to click.

## A. Create the empty repository

1. Open this address in your browser: https://github.com/organizations/First-Rungs/repositories/new
2. Under **Owner**, make sure it says **First-Rungs**.
3. In **Repository name**, type: `ladders`
4. In **Description**, type: `Open capability ladders, 0 to 100, so young people start work already past the first rungs of the field they choose.`
5. Choose **Public**.
6. Leave **Add a README file** unticked.
7. Leave **Add .gitignore** set to **None**.
8. Leave **Choose a license** set to **None**.
9. Click the green **Create repository** button.

You will see a page titled "Quick setup". You do not need to do anything on it. Leave it.

## B. Let Claude's GitHub access reach the First-Rungs organization

1. Open this address: https://github.com/settings/installations
2. In the list of **Installed GitHub Apps**, find **Claude** and click **Configure** next to it.
3. If you are asked for your password or a code, enter it.
4. Under **Repository access**, if the page shows an account switcher at the top, or a section listing organizations, choose **First-Rungs**. If First-Rungs is not listed there, scroll to the bottom of the page and look for **Install on another account** (or open https://github.com/apps/claude and click **Configure**), then choose **First-Rungs**.
5. Select **All repositories**.
6. Click **Save** (or **Install**).

## C. The Coordinator pushes

Tell the Coordinator: "First-Rungs/ladders is created and Claude has access." The Coordinator then runs, from its workspace:

```
cd /home/claude/firstrungs/repo
git remote add origin https://github.com/First-Rungs/ladders.git
git push -u origin main
```

You do not need to run these yourself.

## D. Protect the main branch (after step C)

1. Open: https://github.com/First-Rungs/ladders/settings/branches
2. Click **Add classic branch protection rule** (if you only see **Add branch ruleset**, click that instead and use the ruleset steps below).
3. In **Branch name pattern**, type: `main`
4. Tick **Require a pull request before merging**.
5. Under it, tick **Require approvals**, and set **Required number of approvals before merging** to **1**.
6. Tick **Require status checks to pass before merging**.
7. Under it, tick **Require branches to be up to date before merging**.
8. In the search box that appears under it, type `checks` and click **checks** in the list. (It only appears after the checks have run once. The Coordinator's first pull request makes it appear. If it is not there yet, save now and come back to add it after that first pull request.)
9. Tick **Do not allow bypassing the above settings**.
10. Click the green **Create** button at the bottom.

**If you saw "Add branch ruleset" instead:**

1. In **Ruleset Name**, type: `protect main`
2. Set **Enforcement status** to **Active**.
3. Under **Target branches**, click **Add target**, then **Include default branch**.
4. Tick **Require a pull request before merging**, and set **Required approvals** to **1**.
5. Tick **Require status checks to pass**, click **Add checks**, type `checks`, and select it.
6. Tick **Block force pushes**.
7. Click **Create**.

The "two maintainers for a new rung" rule in CONTRIBUTING.md is kept by maintainers, not by this setting, so a one-line wording fix can still go through with one approval.
