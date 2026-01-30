import os
import subprocess

ENV_FILE = ".env"
ENVS = ["production", "preview", "development"]


def read_env_file(filepath):
    vars = {}
    with open(filepath, "r") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" in line:
                key, value = line.split("=", 1)
                vars[key] = value
    return vars


def sync_to_vercel(vars):
    for key, value in vars.items():
        for env in ENVS:
            print(f"Setting {key} for {env}...")
            # Use --force to overwrite if exists
            cmd = ["vercel", "env", "add", key, env, "--force"]

            # Pass value via stdin
            process = subprocess.Popen(
                cmd,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
            )
            stdout, stderr = process.communicate(input=value)

            if process.returncode == 0:
                print(f"✅ Successfully set {key} for {env}")
            else:
                print(f"❌ Failed to set {key} for {env}")
                print(f"Error: {stderr}")


if __name__ == "__main__":
    print("Reading .env file...")
    env_vars = read_env_file(ENV_FILE)
    print(f"Found {len(env_vars)} variables.")

    print("Syncing to Vercel...")
    sync_to_vercel(env_vars)
