# Pulse Pre-Interview Task PRD

## Overview
This PRD outlines the completion of both mandatory task options for the Pulse pre-interview task. Option 1 involves building a small MVP prototype in TypeScript for a new feature. Option 2 proposes a new feature/workflow. The focus is on demonstrating creativity, reasoning, and problem-solving while keeping solutions simple and clean.

## Option 1: Code-Based Task - Proactive Workflow Optimizer MVP

### Feature Summary
A CLI-based AI module that analyzes user habits from mock calendar and task data to proactively suggest workflow optimizations, such as reducing over-scheduling or improving time allocation for better productivity.

### Requirements
- New feature not currently in Pulse.
- Emphasizes proactivity and automation.
- Small MVP: TypeScript CLI script.
- Input: JSON file with mock data.
- Output: Console suggestions.

### Planning and Architecture
- **Tech Stack**: TypeScript, Node.js (no frameworks for minimalism).
- **Architecture**:
  - Single script file (`optimizer.ts`).
  - Input parsing: Read JSON from file.
  - Analysis logic: Simple functions to detect patterns (e.g., meeting frequency, task overload).
  - Output: Formatted console messages.
- **Assumptions/Limitations**:
  - Mock data only; no real API integrations.
  - Basic logic (no ML); extensible for future AI.
  - Runs on Node.js 16+.
- **Deliverables**:
  - `optimizer.ts` script.
  - Sample `mockData.json`.
  - Run instructions: `npx ts-node optimizer.ts mockData.json`.

### Implementation Steps
1. Set up TypeScript project (package.json, tsconfig.json).
2. Create mock data file.
3. Implement analysis functions.
4. Add CLI interface.
5. Test with sample data.

## Option 2: Non-Code Task - AI-Powered Decision Support Dashboard

### Feature Summary
A workflow that aggregates calendar, tasks, emails, and notes data to provide AI-driven insights and recommendations for strategic decisions, enhancing Pulse's AI COO capabilities.

### Target User / Problem
Busy executives/managers facing information overload and decision paralysis from scattered data, leading to suboptimal choices and burnout.

### Use Case
Startup founder Alex uses the dashboard to get real-time insights on funding risks and resource allocation, applying suggestions to automate adjustments.

### Expected Output / Flow
1. Data aggregation from sources.
2. AI insight generation.
3. Recommendation engine.
4. Interactive dashboard with visualizations.
5. Feedback loop for learning.

### (Optional) Sketches
- Dashboard wireframe: Header, insight cards, bar chart, action buttons.

## Submission Notes
- Both options completed for comprehensive demonstration.
- Code is minimal and focused on core functionality.
- PRD serves as planning document; implementation follows.
- MVP tested with Jest; all unit tests pass.
- Run with `npm start`; tests with `npm test`.