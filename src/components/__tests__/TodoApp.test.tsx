import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import TodoApp from '../TodoApp';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  clear: jest.fn()
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('TodoApp', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockReturnValue(null);
    localStorageMock.setItem.mockClear();
  });

  // 測試 1: 新增待辦事項
  test('應該能夠新增待辦事項', async () => {
    render(<TodoApp />);
    
    const input = screen.getByPlaceholderText('輸入新的待辦事項...');
    const addButton = screen.getByText('新增');
    
    // 輸入待辦事項
    fireEvent.change(input, { target: { value: '測試待辦事項' } });
    
    // 點擊新增按鈕
    fireEvent.click(addButton);
    
    // 驗證待辦事項已新增
    await waitFor(() => {
      expect(screen.getByText('測試待辦事項')).toBeInTheDocument();
    });
    
    // 驗證輸入框已清空
    expect(input).toHaveValue('');
  });

  // 測試 2: 切換完成狀態
  test('應該能夠切換待辦事項的完成狀態', async () => {
    render(<TodoApp />);
    
    const input = screen.getByPlaceholderText('輸入新的待辦事項...');
    const addButton = screen.getByText('新增');
    
    // 新增待辦事項
    fireEvent.change(input, { target: { value: '測試待辦事項' } });
    fireEvent.click(addButton);
    
    await waitFor(() => {
      expect(screen.getByText('測試待辦事項')).toBeInTheDocument();
    });
    
    // 找到 checkbox 並點擊
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    // 驗證待辦事項已完成
    await waitFor(() => {
      expect(checkbox).toBeChecked();
    });
    
    // 再次點擊取消完成
    fireEvent.click(checkbox);
    
    await waitFor(() => {
      expect(checkbox).not.toBeChecked();
    });
  });

  // 測試 3: 刪除待辦事項
  test('應該能夠刪除待辦事項', async () => {
    render(<TodoApp />);
    
    const input = screen.getByPlaceholderText('輸入新的待辦事項...');
    const addButton = screen.getByText('新增');
    
    // 新增待辦事項
    fireEvent.change(input, { target: { value: '要刪除的待辦事項' } });
    fireEvent.click(addButton);
    
    await waitFor(() => {
      expect(screen.getByText('要刪除的待辦事項')).toBeInTheDocument();
    });
    
    // 點擊刪除按鈕
    const deleteButton = screen.getByText('刪除');
    fireEvent.click(deleteButton);
    
    // 驗證待辦事項已刪除
    await waitFor(() => {
      expect(screen.queryByText('要刪除的待辦事項')).not.toBeInTheDocument();
    });
  });

  // 測試 4: 篩選功能
  test('應該能夠篩選待辦事項', async () => {
    render(<TodoApp />);
    
    const input = screen.getByPlaceholderText('輸入新的待辦事項...');
    const addButton = screen.getByText('新增');
    
    // 新增兩個待辦事項
    fireEvent.change(input, { target: { value: '未完成的待辦事項' } });
    fireEvent.click(addButton);
    
    fireEvent.change(input, { target: { value: '要完成的待辦事項' } });
    fireEvent.click(addButton);
    
    await waitFor(() => {
      expect(screen.getByText('未完成的待辦事項')).toBeInTheDocument();
      expect(screen.getByText('要完成的待辦事項')).toBeInTheDocument();
    });
    
    // 完成第二個待辦事項
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);
    
    // 點擊「已完成」篩選
    const completedFilter = screen.getByText(/已完成/);
    fireEvent.click(completedFilter);
    
    // 驗證只顯示已完成的待辦事項
    await waitFor(() => {
      expect(screen.getByText('要完成的待辦事項')).toBeInTheDocument();
      expect(screen.queryByText('未完成的待辦事項')).not.toBeInTheDocument();
    });
    
    // 點擊「未完成」篩選
    const incompleteFilter = screen.getByText(/未完成/);
    fireEvent.click(incompleteFilter);
    
    // 驗證只顯示未完成的待辦事項
    await waitFor(() => {
      expect(screen.getByText('未完成的待辦事項')).toBeInTheDocument();
      expect(screen.queryByText('要完成的待辦事項')).not.toBeInTheDocument();
    });
  });

  // 測試 5: 編輯待辦事項
  test('應該能夠編輯待辦事項', async () => {
    render(<TodoApp />);
    
    const input = screen.getByPlaceholderText('輸入新的待辦事項...');
    const addButton = screen.getByText('新增');
    
    // 新增待辦事項
    fireEvent.change(input, { target: { value: '原始待辦事項' } });
    fireEvent.click(addButton);
    
    await waitFor(() => {
      expect(screen.getByText('原始待辦事項')).toBeInTheDocument();
    });
    
    // 點擊編輯按鈕
    const editButton = screen.getByText('編輯');
    fireEvent.click(editButton);
    
    // 找到編輯輸入框並修改內容
    const editInput = screen.getByDisplayValue('原始待辦事項');
    fireEvent.change(editInput, { target: { value: '修改後的待辦事項' } });
    
    // 點擊儲存按鈕
    const saveButton = screen.getByText('儲存');
    fireEvent.click(saveButton);
    
    // 驗證待辦事項已修改
    await waitFor(() => {
      expect(screen.getByText('修改後的待辦事項')).toBeInTheDocument();
      expect(screen.queryByText('原始待辦事項')).not.toBeInTheDocument();
    });
  });

  // 測試 6: localStorage 功能
  test('應該能夠從 localStorage 載入資料', () => {
    const mockTodos = [
      {
        id: 1,
        title: '已儲存的待辦事項',
        isCompleted: false,
        createdAt: '2023-01-01T00:00:00.000Z'
      }
    ];
    
    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockTodos));
    
    render(<TodoApp />);
    
    expect(screen.getByText('已儲存的待辦事項')).toBeInTheDocument();
  });
}); 