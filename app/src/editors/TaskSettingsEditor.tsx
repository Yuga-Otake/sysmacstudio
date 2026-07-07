import { useState } from 'react'
import { mockTaskIoAssign, mockTaskProgramAssign, mockTasks, type TaskDefRow } from '../data/mockProject'

type View = 'tasks' | 'io' | 'programs' | 'exclusion'

export function TaskSettingsEditor() {
  const [view, setView] = useState<View>('tasks')
  const [tasks, setTasks] = useState<TaskDefRow[]>(mockTasks)
  const [selectedId, setSelectedId] = useState<string>(mockTasks[0].id)

  const selected = tasks.find((t) => t.id === selectedId) ?? tasks[0]

  const updateField = (key: keyof TaskDefRow, value: string | boolean) => {
    setTasks((prev) => prev.map((t) => (t.id === selectedId ? { ...t, [key]: value } : t)))
  }

  const addTask = () => {
    const id = `task-new-${Date.now()}`
    const newTask: TaskDefRow = {
      id,
      name: `NewTask_${tasks.length}`,
      type: 'イベントタスク',
      priority: '48',
      period: '(イベント起動)',
      overrunDetect: false,
      timeout: '50.00 ms',
      varAccessPercent: 10,
      deletable: true,
    }
    setTasks((prev) => [...prev, newTask])
    setSelectedId(id)
  }

  const removeTask = (id: string) => {
    const t = tasks.find((x) => x.id === id)
    if (!t?.deletable) return
    setTasks((prev) => prev.filter((x) => x.id !== id))
    if (selectedId === id) setSelectedId(tasks[0].id)
  }

  return (
    <div className="ss-tasksettings-editor">
      <div className="ss-tasksettings-nav">
        <button className={view === 'tasks' ? 'active' : ''} onClick={() => setView('tasks')}>タスク設定</button>
        <button className={view === 'io' ? 'active' : ''} onClick={() => setView('io')}>I/Oを制御するタスク設定</button>
        <button className={view === 'programs' ? 'active' : ''} onClick={() => setView('programs')}>プログラムの割付設定</button>
        <button className={view === 'exclusion' ? 'active' : ''} onClick={() => setView('exclusion')}>変数のタスク間排他制御設定</button>
      </div>
      <div className="ss-tasksettings-body">
        {view === 'tasks' && (
          <div className="ss-tasksettings-tasks">
            <div className="ss-tasksettings-list">
              <div className="ss-tasksettings-list-toolbar">
                <button onClick={addTask}>＋</button>
              </div>
              {tasks.map((t) => (
                <div
                  key={t.id}
                  className={`ss-tasksettings-list-item ${selectedId === t.id ? 'selected' : ''}`}
                  onClick={() => setSelectedId(t.id)}
                >
                  <span>{t.name}</span>
                  {t.deletable && (
                    <button
                      className="ss-tasksettings-del"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeTask(t.id)
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="ss-tasksettings-form">
              <div className="ss-form-row">
                <label>タスク名</label>
                <input
                  className="ss-cell-input"
                  value={selected.name}
                  disabled={!selected.deletable}
                  onChange={(e) => updateField('name', e.target.value)}
                />
              </div>
              <div className="ss-form-row">
                <label>タスクタイプ</label>
                <span>{selected.type}（優先度 {selected.priority}）</span>
              </div>
              <div className="ss-form-row">
                <label>周期・実行条件</label>
                <input
                  className="ss-cell-input"
                  value={selected.period}
                  onChange={(e) => updateField('period', e.target.value)}
                />
              </div>
              <div className="ss-form-row">
                <label>タスク周期オーバー検知</label>
                <input
                  type="checkbox"
                  checked={selected.overrunDetect}
                  onChange={(e) => updateField('overrunDetect', e.target.checked)}
                />
              </div>
              <div className="ss-form-row">
                <label>タスク実行タイムアウト時間</label>
                <input
                  className="ss-cell-input"
                  value={selected.timeout}
                  onChange={(e) => updateField('timeout', e.target.value)}
                />
              </div>
              <div className="ss-form-row">
                <label>変数アクセス時間［％］</label>
                <input
                  className="ss-cell-input"
                  type="number"
                  value={selected.varAccessPercent}
                  onChange={(e) => updateField('varAccessPercent', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
        {view === 'io' && (
          <table className="ss-vartable">
            <thead>
              <tr>
                <th>登録ユニット</th>
                <th>I/Oリフレッシュを行うタスク</th>
              </tr>
            </thead>
            <tbody>
              {mockTaskIoAssign.map((row) => (
                <tr key={row.unitName}>
                  <td>{row.unitName}</td>
                  <td>
                    <select className="ss-cell-input" defaultValue={row.assignedTask}>
                      {tasks
                        .filter((t) => ['プライマリ定周期タスク'].includes(t.name) || t.priority === '5' || t.priority === '16')
                        .map((t) => (
                          <option key={t.id} value={t.name}>
                            {t.name}
                          </option>
                        ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {view === 'programs' && (
          <table className="ss-vartable">
            <thead>
              <tr>
                <th>タスク</th>
                <th>割付済みプログラム（実行順）</th>
              </tr>
            </thead>
            <tbody>
              {mockTaskProgramAssign.map((row) => (
                <tr key={row.task}>
                  <td>{row.task}</td>
                  <td>{row.programs.length > 0 ? row.programs.join(' → ') : '（未割付）'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {view === 'exclusion' && (
          <div className="ss-output-muted" style={{ padding: 12 }}>
            変数のタスク間排他制御設定は未登録です。グローバル変数テーブルから「タスク間排他制御設定に登録」で追加できます。
          </div>
        )}
      </div>
    </div>
  )
}
