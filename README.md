# Fieldnotes

Fieldnotes is a flashcard app for learning web deployment. Its library contains 12 cards across Git essentials, Azure App Service and CI/CD workflows. In Study, reveal each answer and rate your recall. Progress shows the latest rating for every card and persists across refreshes in the same browser at the same site.

## Run locally

Open this folder in VS Code and run the commands below in its terminal with Node.js 24 LTS installed. The app uses only built-in Node.js modules.

```sh
npm test
npm start
```

Open [Fieldnotes locally](http://localhost:4173). To test the full loop, choose Git essentials, reveal the first answer, select **Got it**, then open **Progress**. On a fresh browser the total changes from 0 to 1 of 12. Refresh to check persistence. Stop the local server with Ctrl+C.

## Source map

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and accessible navigation |
| `static/app.js` | Library, flashcard interactions and progress |
| `static/decks.js` | Questions and answers |
| `static/style.css` | Responsive layout and deck covers |
| `server.js` | HTTP server that listens on the port supplied by Azure |
| `package.json` | Node runtime, start and test commands |
| `test/server.test.js` | HTTP checks for the homepage, assets and routes |

## Deploy from GitHub

1. Open the [assignment repository](https://github.com/ahmedfaraz777/fieldnotes-study) and verify that `main` contains `server.js` and `package.json` at the root.
2. In [Azure Portal](https://portal.azure.com), create a **Web App**. Choose the class subscription, resource group `rg-webapp-assignment`, a globally unique app name, **Code**, **Node 24 LTS**, **Linux**, and a nearby region offering **Free F1**. Check the plan summary before creating the app. If F1 is unavailable, check another permitted region or the class subscription's limits before choosing a paid plan.
3. Open the new app. In **Configuration → General settings** (or **Stack settings**), set the startup command to `npm start` and save. This app reads Azure’s `PORT` automatically.
4. Open **Deployment Center → Settings**. Select **GitHub**, authorize the account, choose the owner, `fieldnotes-study` and `main`, and select **GitHub Actions**. If offered, choose **user-assigned identity** for authentication. Save. Azure creates the deployment workflow in `.github/workflows/` and configures its identity. A school administrator may need to grant permission to assign that identity.
5. In the repository’s **Actions** tab, open the generated workflow and verify the build and deployment jobs succeed. Copy the run URL and commit SHA. Open **Overview → Default domain** for the Azure app. Verify the heading **Your study library** and try one card using the public HTTPS address. Capture the page with its address visible.

## Demonstrate automatic deployment

After verifying the baseline on Azure, synchronize the Azure-generated workflow into the local checkout.

```sh
git switch main
git pull --ff-only origin main
```

In `static/app.js`, change the library’s visible heading from **Your study library** to **Your deployment study library**. Save it, run the tests, then commit and push.

```sh
npm test
git add static/app.js
git commit -m "Update the study library heading"
git push origin main
```

Watch the new push-triggered Actions run. Match its commit SHA to `git rev-parse HEAD`, wait for the deployment job to succeed, then refresh the same Azure URL and capture the new heading. Save both run links and both public-page screenshots with your assignment.

**Why the change appears automatically.** The workflow registered in the repository listens for pushes to `main`. GitHub Actions checks out the pushed revision, runs the configured build steps, authenticates to Azure and deploys to the linked App Service. A successful run and the changed heading at the same public URL together demonstrate the update.

| Evidence | What to record |
| --- | --- |
| App Service | Resource group, app name, region and pricing tier |
| Integration | Deployment Center showing GitHub, repository and branch |
| Initial deployment | Run URL, commit SHA, public URL and original heading |
| Automatic update | Second run URL, push trigger, changed commit SHA and new heading at the same URL |

Microsoft’s guides cover the [Node.js runtime and Free F1 setup](https://learn.microsoft.com/en-us/azure/app-service/quickstart-nodejs) and [GitHub Actions deployment and identity](https://learn.microsoft.com/en-us/azure/app-service/deploy-github-actions).

