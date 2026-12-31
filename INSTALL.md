# Installing these skills

Instructions for Claude, for when someone gives you this folder or its zip and asks you to install the skills.

1. If it is a zip, unzip it into a new folder.
2. Run `bash install.sh --list` and tell the person which groups there are. Ask which ones they want. Recommend only the groups they will use: with too many skills installed, Claude sees shortened descriptions and can miss the right one. If they already said which groups, or "everything", don't ask again.
3. Run `bash install.sh` with those groups, such as `bash install.sh websites working-carefully`, or `bash install.sh all`. Add `--agents` only if they want the 284 helper agents.
4. Never delete or replace skills they already have. The script leaves those alone. Use `--update` only if the person asks for newer versions. The old ones are then kept in `replaced-skills`.
5. Tell them what the last lines say: how many were added, left alone or failed. Then ask them to start a new chat.
6. Point them to `Plugins to install.pdf` for the three plugins, which they add themselves.

`all` and `from-makers` need Git and the internet, because seven skills are fetched from their makers. On Windows without Git Bash, copy the folders inside `skills/<group>/` to `%USERPROFILE%\.claude\skills\` yourself, skipping names that already exist.
