import React, { useState, useEffect } from 'react';
import { TodoItem, FilterType } from '../types/todo';
import './TodoApp.css';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  // 從 localStorage 載入資料
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos).map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }));
      setTodos(parsedTodos);
    }
  }, []);

  // 儲存到 localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // 新增待辦事項
  const addTodo = () => {
    if (newTodoTitle.trim()) {
      const newTodo: TodoItem = {
        id: Date.now(),
        title: newTodoTitle.trim(),
        isCompleted: false,
        createdAt: new Date()
      };
      setTodos([...todos, newTodo]);
      setNewTodoTitle('');
    }
  };

  // 切換完成狀態
  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ));
  };

  // 刪除待辦事項
  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 開始編輯
  const startEditing = (todo: TodoItem) => {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
  };

  // 儲存編輯
  const saveEdit = () => {
    if (editingTitle.trim() && editingId !== null) {
      setTodos(todos.map(todo =>
        todo.id === editingId ? { ...todo, title: editingTitle.trim() } : todo
      ));
      setEditingId(null);
      setEditingTitle('');
    }
  };

  // 取消編輯
  const cancelEdit = () => {
    setEditingId(null);
    setEditingTitle('');
  };

  // 篩選待辦事項
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'completed':
        return todo.isCompleted;
      case 'incomplete':
        return !todo.isCompleted;
      default:
        return true;
    }
  });

  // 處理 Enter 鍵
  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      action();
    }
  };

  return (
    <div className="todo-app">
      <div className="todo-container">
        <h1>待辦事項管理</h1>
        
        {/* 新增待辦事項 */}
        <div className="add-todo">
          <input
            type="text"
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, addTodo)}
            placeholder="輸入新的待辦事項..."
            className="todo-input"
          />
          <button onClick={addTodo} className="add-btn">
            新增
          </button>
        </div>

        {/* 篩選器 */}
        <div className="filter-container">
          <button
            onClick={() => setFilter('all')}
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          >
            全部 ({todos.length})
          </button>
          <button
            onClick={() => setFilter('incomplete')}
            className={`filter-btn ${filter === 'incomplete' ? 'active' : ''}`}
          >
            未完成 ({todos.filter(t => !t.isCompleted).length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          >
            已完成 ({todos.filter(t => t.isCompleted).length})
          </button>
        </div>

        {/* 待辦事項列表 */}
        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              {filter === 'all' ? '還沒有待辦事項' : '沒有符合條件的待辦事項'}
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
                {editingId === todo.id ? (
                  <div className="edit-mode">
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onKeyPress={(e) => handleKeyPress(e, saveEdit)}
                      className="edit-input"
                      autoFocus
                    />
                    <button onClick={saveEdit} className="save-btn">儲存</button>
                    <button onClick={cancelEdit} className="cancel-btn">取消</button>
                  </div>
                ) : (
                  <>
                    <div className="todo-content">
                      <input
                        type="checkbox"
                        checked={todo.isCompleted}
                        onChange={() => toggleTodo(todo.id)}
                        className="todo-checkbox"
                      />
                      <span className="todo-title">{todo.title}</span>
                      <span className="todo-date">
                        {todo.createdAt.toLocaleDateString('zh-TW')}
                      </span>
                    </div>
                    <div className="todo-actions">
                      <button
                        onClick={() => startEditing(todo)}
                        className="edit-btn"
                      >
                        編輯
                      </button>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="delete-btn"
                      >
                        刪除
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoApp; 