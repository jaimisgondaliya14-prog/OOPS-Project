import time
from collections import deque, defaultdict

# Graph with at least 10 nodes (Adjacency List)
graph = defaultdict(list)
for u, v in [(1,2),(1,3),(2,4),(2,5),(3,6),(3,7),
             (4,8),(5,9),(6,10),(7,11),(8,12),(9,13)]:
    graph[u].append(v)
    graph[v].append(u)

# Depth First Search (to find a target node)
def dfs_search(start, target):
    visited, stack = set(), [start]
    t0 = time.perf_counter()
    while stack:
        node = stack.pop()
        if node == target:  # found target
            t1 = time.perf_counter()
            return True, t1 - t0
        if node not in visited:
            visited.add(node)
            stack.extend(reversed(graph[node]))
    return False, None

# Breadth First Search (to find a target node)
def bfs_search(start, target):
    visited, queue = {start}, deque([start])
    t0 = time.perf_counter()
    while queue:
        node = queue.popleft()
        if node == target:  # found target
            t1 = time.perf_counter()
            return True, t1 - t0
        for n in graph[node]:
            if n not in visited:
                visited.add(n)
                queue.append(n)
    return False, None

# Run searches for some target nodes
start_node = 1
targets = [5, 10, 13]  # choose nodes at different depths

print("Searching in Graph using DFS and BFS:\n")
for target in targets:
    found, t = dfs_search(start_node, target)
    print(f"DFS Search for {target}: Found={found}, Time={t:.8f}s")

    found, t = bfs_search(start_node, target)
    print(f"BFS Search for {target}: Found={found}, Time={t:.8f}s")
    print("-"*50)

# Print graph in adjacency list format
print("\nGraph (Adjacency List):")
for node, neighbors in graph.items():
    print(f"{node} -> {neighbors}”)