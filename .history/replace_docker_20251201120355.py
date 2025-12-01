# replace_docker.py
import os

def replace_file(repo):
    sanitized = open("docker-compose-sanitized.yml", "rb").read()
    for commit in repo.commits:
        for file_change in commit.file_changes:
            if file_change.path == b'docker-compose.yml':
                file_change.data = sanitized
