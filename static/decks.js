export const decks = [
  { id: 'git', topic: 'Version control', title: 'Git essentials', art: 'branch', code: 'G',
    desc: 'Track changes from your first commit to a shared branch.',
    cards: [
      ['What does staging a file do?', 'It selects the current changes to include in your next commit.'],
      ['How does a commit differ from a push?', 'A commit records a snapshot locally. A push sends commits to a remote repository.'],
      ['What is a branch?', 'A movable name for a line of commits. You can develop a change on its own branch.'],
      ['Why pull before editing a workflow created by Azure?', 'Pulling brings the remote workflow commit into your local branch so your next change builds on it.']
    ] },
  { id: 'azure', topic: 'Cloud hosting', title: 'Azure App Service', art: 'cloud', code: 'A',
    desc: 'Explore the resources that keep a web app online.',
    cards: [
      ['What does Azure App Service manage?', 'It hosts your application and manages the underlying web server infrastructure.'],
      ['What is a resource group?', 'A container for related Azure resources, such as a web app and its hosting plan.'],
      ['What does an App Service plan control?', 'The compute resources, region, pricing tier and features available to its apps.'],
      ['Where can you find the public URL of your app?', 'Open the web app in Azure Portal and copy the default domain shown on its Overview page.']
    ] },
  { id: 'pipeline', topic: 'Automation', title: 'CI/CD workflows', art: 'flow', code: 'C',
    desc: 'Follow a code change from GitHub all the way to the browser.',
    cards: [
      ['What can trigger a deployment after a code change?', 'A GitHub Actions workflow can listen for a push to the configured branch, such as main.'],
      ['How do CI and continuous deployment work together?', 'CI checks the new code. Continuous deployment publishes the revision automatically after the required checks pass.'],
      ['Why does the workflow authenticate with Azure?', 'It needs permission to deploy the selected revision to the target web app.'],
      ['How can you verify that the latest commit is live?', 'Match the commit to its successful Actions run, then refresh the public URL and check for the visible change.']
    ] }
];
