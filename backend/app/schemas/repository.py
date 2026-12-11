from pydantic import BaseModel


class RepositoryRequest(BaseModel):
    url: str


class RepositoryResponse(BaseModel):
    name: str
    full_name: str
    description: str | None
    url: str
    stars: int
    forks: int
    language: str | None
    open_issues: int
    default_branch: str
    owner: str