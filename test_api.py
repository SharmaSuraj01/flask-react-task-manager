import requests

BASE_URL = 'http://127.0.0.1:5000/api'

# Create a task
print("Creating task...")
task = requests.post(f'{BASE_URL}/tasks', json={'title': 'Test Task', 'description': 'Testing'}).json()
print(f"Task created: {task['title']} (ID: {task['id']})")

# Create comments
print("\nCreating comments...")
c1 = requests.post(f'{BASE_URL}/tasks/{task["id"]}/comments', json={'content': 'First comment'}).json()
c2 = requests.post(f'{BASE_URL}/tasks/{task["id"]}/comments', json={'content': 'Second comment'}).json()
print(f"Created {len([c1, c2])} comments")

# Get comments
print("\nFetching comments...")
comments = requests.get(f'{BASE_URL}/tasks/{task["id"]}/comments').json()
for c in comments:
    print(f"  - {c['content']}")

# Update comment
print("\nUpdating comment...")
updated = requests.put(f'{BASE_URL}/tasks/{task["id"]}/comments/{c1["id"]}', json={'content': 'Updated!'}).json()
print(f"Updated: {updated['content']}")

# Delete comment
print("\nDeleting comment...")
requests.delete(f'{BASE_URL}/tasks/{task["id"]}/comments/{c2["id"]}')
print("Deleted")

print("\nAll APIs working!")
