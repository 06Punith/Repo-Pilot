from urllib.parse import urlparse

import requests


GITHUB_API_URL = "https://api.github.com"


def parse_repository_url(repository_url: str) -> tuple[str, str]:
    parsed_url = urlparse(repository_url.strip())

    if parsed_url.hostname != "github.com":
        raise ValueError("URL must be a GitHub repository URL.")

    path_parts = [
        part for part in parsed_url.path.split("/")
        if part
    ]

    if len(path_parts) != 2:
        raise ValueError(
            "URL must point to a GitHub repository."
        )

    owner, repository = path_parts

    if repository.endswith(".git"):
        repository = repository[:-4]

    return owner, repository


def get_repository(repository_url: str) -> dict:
    owner, repository = parse_repository_url(repository_url)

    response = requests.get(
        f"{GITHUB_API_URL}/repos/{owner}/{repository}",
        headers={
            "Accept": "application/vnd.github+json"
        },
        timeout=10,
    )

    if response.status_code == 404:
        raise ValueError("Repository was not found.")

    if response.status_code != 200:
        raise ValueError(
            "GitHub could not provide repository information."
        )

    data = response.json()

    return {
        "name": data["name"],
        "full_name": data["full_name"],
        "description": data["description"],
        "url": data["html_url"],
        "stars": data["stargazers_count"],
        "forks": data["forks_count"],
        "language": data["language"],
        "open_issues": data["open_issues_count"],
        "default_branch": data["default_branch"],
        "owner": data["owner"]["login"],
    }