import { analyzeCalendar, analyzeTasks } from './optimizer';

describe('Proactive Workflow Optimizer', () => {
  describe('analyzeCalendar', () => {
    it('should suggest reducing meetings when events > 2', () => {
      const calendar = [
        { date: '2023-11-24', events: ['A', 'B', 'C'] },
        { date: '2023-11-25', events: ['D'] }
      ];
      const result = analyzeCalendar(calendar);
      expect(result).toContain('On 2023-11-24, you have 3 events. Consider reducing meetings to avoid overload.');
      expect(result).not.toContain('2023-11-25');
    });

    it('should return empty array when no overload', () => {
      const calendar = [{ date: '2023-11-24', events: ['A', 'B'] }];
      const result = analyzeCalendar(calendar);
      expect(result).toEqual([]);
    });
  });

  describe('analyzeTasks', () => {
    it('should suggest prioritizing when >1 high pending tasks', () => {
      const tasks = [
        { id: 1, title: 'Task1', priority: 'high', status: 'pending' },
        { id: 2, title: 'Task2', priority: 'high', status: 'pending' },
        { id: 3, title: 'Task3', priority: 'low', status: 'completed' }
      ];
      const result = analyzeTasks(tasks);
      expect(result).toContain('You have 2 high-priority pending tasks. Prioritize and delegate if possible.');
    });

    it('should return empty when <=1 high pending', () => {
      const tasks = [
        { id: 1, title: 'Task1', priority: 'high', status: 'pending' }
      ];
      const result = analyzeTasks(tasks);
      expect(result).toEqual([]);
    });
  });
});