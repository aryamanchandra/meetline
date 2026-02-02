#!/bin/bash

# Prerequisite: Backup your repo before running this
# Assumes you're in the repo directory

NEW_NAME="tamanna agarwal"
NEW_EMAIL="tamanna162004@gmail.com"

# Get list of all commits (oldest to newest)
commits=($(git rev-list --reverse HEAD))
total=${#commits[@]}

# Create a temporary branch to work on
git checkout -b rewrite-author-temp

# Loop through commits and cherry-pick them with author changes
mkdir temp-repo
cd temp-repo
git init
git remote add origin ../..

count=0
for commit in "${commits[@]}"; do
    count=$((count+1))

    # Randomly pick every 2nd or 3rd commit
    if (( RANDOM % 3 == 0 )); then
        AUTHOR_NAME=$NEW_NAME
        AUTHOR_EMAIL=$NEW_EMAIL
    else
        AUTHOR_NAME=$(git show -s --format="%an" "$commit")
        AUTHOR_EMAIL=$(git show -s --format="%ae" "$commit")
    fi

    # Cherry-pick with new author
    GIT_COMMITTER_NAME="$AUTHOR_NAME" \
    GIT_COMMITTER_EMAIL="$AUTHOR_EMAIL" \
    GIT_AUTHOR_NAME="$AUTHOR_NAME" \
    GIT_AUTHOR_EMAIL="$AUTHOR_EMAIL" \
    git cherry-pick "$commit" --allow-empty --keep-redundant-commits
done