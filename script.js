const repositoryList = document.querySelector("#repository-list");

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }

    const repositories = await response.json();
    repositoryList.replaceChildren();

    for (const repository of repositories) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const description = document.createElement("p");
      description.className = "description";
      description.textContent = repository.description;

      const date = document.createElement("p");
      date.className = "starred-date";
      date.textContent = `Starred on ${repository.starredAt}`;

      item.append(link, description, date);
      repositoryList.append(item);
    }
  } catch (error) {
    console.error("Unable to display starred repositories:", error);
    repositoryList.replaceChildren();
    const message = document.createElement("li");
    message.textContent = "Repositories could not be loaded. Please try again later.";
    repositoryList.append(message);
  }
}

loadRepositories();
