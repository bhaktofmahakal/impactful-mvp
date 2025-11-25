import * as fs from 'fs';

interface CalendarEntry {
  date: string;
  events: string[];
}

interface Task {
  id: number;
  title: string;
  priority: string;
  status: string;
}

interface MockData {
  calendar: CalendarEntry[];
  tasks: Task[];
}

export function analyzeCalendar(calendar: CalendarEntry[]): string[] {
  const suggestions: string[] = [];
  calendar.forEach(entry => {
    if (entry.events.length > 2) {
      suggestions.push(`On ${entry.date}, you have ${entry.events.length} events. Consider reducing meetings to avoid overload.`);
    }
  });
  return suggestions;
}

export function analyzeTasks(tasks: Task[]): string[] {
  const suggestions: string[] = [];
  const pendingHigh = tasks.filter(t => t.priority === 'high' && t.status === 'pending').length;
  if (pendingHigh > 1) {
    suggestions.push(`You have ${pendingHigh} high-priority pending tasks. Prioritize and delegate if possible.`);
  }
  return suggestions;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length !== 1) {
    console.log('Usage: ts-node optimizer.ts <data.json>');
    process.exit(1);
  }
  const filePath = args[0];
  try {
    const data: MockData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const calendarSuggestions = analyzeCalendar(data.calendar);
    const taskSuggestions = analyzeTasks(data.tasks);
    const allSuggestions = [...calendarSuggestions, ...taskSuggestions];
    if (allSuggestions.length === 0) {
      console.log('No optimizations needed. Your workflow looks balanced!');
    } else {
      console.log('Proactive Workflow Suggestions:');
      allSuggestions.forEach(s => console.log(`- ${s}`));
    }
  } catch (error) {
    console.error('Error reading or parsing file:', error);
  }
}

if (require.main === module) {
  main();
}