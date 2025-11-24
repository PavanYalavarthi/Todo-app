import { Injectable } from "@angular/core";
import { type TaskModel } from "./task/task.model";
import { v4 as uuidv4 } from 'uuid'

@Injectable({providedIn: 'root'})
export default class TodoService {
    private tasks: TaskModel[] = [
    {
      id: 't2',
      userId: 'user-1',
      title: 'Data Structures Practice',
      summary: 'Solve 50 problems on arrays, linked lists, and trees',
      dueDate: '2025-11-30'
    },
    {
      id: 't3',
      userId: 'user-1',
      title: 'System Design Basics',
      summary: 'Understand common design patterns and scalability',
      dueDate: '2025-12-15'
    },
    {
      id: 't4',
      userId: 'user-2',
      title: 'Graph Algorithms',
      summary: 'Practice BFS, DFS, Dijkstra, and shortest paths',
      dueDate: '2025-12-05'
    },
    {
      id: 't5',
      userId: 'user-2',
      title: 'Operating Systems Concepts',
      summary: 'Learn processes, threads, and memory management',
      dueDate: '2025-12-12'
    },
    {
      id: 't6',
      userId: 'user-2',
      title: 'Dynamic Programming',
      summary: 'Solve 30 DP problems for placement preparation',
      dueDate: '2025-11-28'
    },
    {
      id: 't7',
      userId: 'user-3',
      title: 'Competitive Programming Practice',
      summary: 'Participate in at least 3 online contests',
      dueDate: '2025-12-10'
    },
    {
      id: 't8',
      userId: 'user-3',
      title: 'Database Design',
      summary: 'Learn normalization, ER diagrams, and queries',
      dueDate: '2025-12-20'
    },
    {
      id: 't9',
      userId: 'user-3',
      title: 'Graph Theory Problems',
      summary: 'Solve 20 graph problems including MST and shortest paths',
      dueDate: '2025-11-25'
    },
    {
      id: 't10',
      userId: 'user-4',
      title: 'REST API Design',
      summary: 'Build sample APIs and understand HTTP methods',
      dueDate: '2025-12-18'
    },
    {
      id: 't11',
      userId: 'user-4',
      title: 'System Design: Scalability',
      summary: 'Understand load balancers, caching, and sharding',
      dueDate: '2025-12-22'
    },
    {
      id: 't12',
      userId: 'user-4',
      title: 'Algorithm Optimization',
      summary: 'Focus on time and space complexity improvements',
      dueDate: '2025-11-29'
    }
  ];

  constructor() {
    const tasks = localStorage.getItem('tasks');

    if (tasks) {
        this.tasks = JSON.parse(tasks);
    }
  }

  getUserTasks(userId: string) {
    return this.tasks.filter(task => task.userId == userId)
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter(task => task.id != taskId)
    this.saveTasks();
  }

  addTask(newTask: TaskModel, userId: string) {
    newTask.id = uuidv4();
    newTask.userId = userId;
    this.tasks.push(newTask);
    this.saveTasks();
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}