import { ReactNode, useMemo } from 'react';
import { Box, Grid, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import DemoCard from '../components/DemoCard';
import CodeBlock from '../components/CodeBlock';
import { basicsDemo } from '../ts/basics';
import { functionsDemo } from '../ts/functions';
import { modelsDemo } from '../ts/models';
import { advancedDemo } from '../ts/advanced';

type DemoRow = [label: string, value: string];

interface LiveOutputProps {
  rows: DemoRow[];
}

// Shows the *actual* return value of the compiled TypeScript module next to its source.
function LiveOutput({ rows }: LiveOutputProps) {
  return (
    <Paper variant="outlined" sx={{ p: 2, bgcolor: '#faf7fb', height: '100%' }}>
      <Typography variant="overline" color="primary" fontWeight={800}>Live output (runs in your browser)</Typography>
      <Stack spacing={1} sx={{ mt: 1 }}>
        {rows.map(([label, value]) => (
          <Box key={label}>
            <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>{label}</Typography>
            <Typography sx={{ fontWeight: 600, wordBreak: 'break-word' }}>{value}</Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

interface SectionProps {
  title: string;
  tag: string;
  description: string;
  file: string;
  code: string;
  rows: DemoRow[];
}

function Section({ title, tag, description, file, code, rows }: SectionProps): JSX.Element {
  return (
    <DemoCard title={title} tag={tag} description={description}>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}><CodeBlock title={file} language="ts" code={code} /></Grid>
        <Grid item xs={12} lg={5}><LiveOutput rows={rows} /></Grid>
      </Grid>
    </DemoCard>
  );
}

const basicsCode = `const studioName: string = 'Dance School';
const capacity: number = 24;
const levels: string[] = ['Beginner', 'Intermediate', 'Advanced'];

// Tuple: fixed length, fixed type per position
const lesson: [string, number, boolean] = ['Kathak', 60, true];

enum Weekday { Mon = 1, Tue, Wed, Thu, Fri, Sat, Sun }
enum DanceStyle { Bollywood = 'BOLLYWOOD', HipHop = 'HIP_HOP' }

let loose: any = 'anything goes';               // opts out of checking
function describe(input: unknown): string {     // must narrow before use
  if (typeof input === 'string') return input.length + ' chars';
  return 'something else';
}
function logLesson(msg: string): void { }       // returns nothing
function fail(msg: string): never { throw new Error(msg); } // never returns

// capacity = 'full';   // ❌ Type 'string' is not assignable to type 'number'`;

const functionsCode = `function monthlyFee(
  base: number,
  seats: number = 1,        // default parameter
  discount?: number         // optional parameter
): number {                 // explicit return type
  const gross = base * seats;
  return discount ? gross - gross * discount : gross;
}

const greet = (name: string, greeting = 'Welcome'): string =>
  \`\${greeting}, \${name}!\`;

type Formatter = (value: number) => string;   // function type
function totalOf(...amounts: number[]): number { /* rest params */ }
function findPrice(title: string): number | undefined { /* … */ }

// monthlyFee('1300');   // ❌ Argument of type 'string' is not assignable to 'number'`;

const modelsCode = `interface Instructor {
  readonly id: number;     // can't be reassigned
  name: string;
  specialty: string;
  bio?: string;            // optional
}

interface DanceClass {
  readonly id: string;
  title: string;
  instructor: Instructor;
  capacity: number;
  enrolled: number;
  room?: string;
}

interface WorkshopClass extends DanceClass { guestArtist: string; }

// Inline object type for one-off shapes
function formatSlot(slot: { day: string; time: string }): string { /* … */ }

// asha.id = 2;   // ❌ Cannot assign to 'id' because it is a read-only property`;

const advancedCode = `type Level = 'beginner' | 'intermediate' | 'advanced';   // literal union
type StudentId = number | string;                        // union

type Person = { name: string; email: string };
type Membership = { plan: 'Starter' | 'Popular' | 'Pro'; since: number };
type Member = Person & Membership;                       // intersection

type Payment =                                           // discriminated union
  | { kind: 'card'; last4: string }
  | { kind: 'upi'; handle: string }
  | { kind: 'cash' };

function describePayment(p: Payment): string {
  switch (p.kind) {
    case 'card': return 'Card ending ' + p.last4;
    case 'upi':  return 'UPI ' + p.handle;
    case 'cash': return 'Cash at the desk';
    default:     return assertNever(p);   // exhaustiveness check
  }
}
// levelBadge('expert');   // ❌ '"expert"' is not assignable to type 'Level'`;

const setupCode = `# 1. Install TypeScript in the project
npm install --save-dev typescript

# 2. Generate tsconfig.json
npx tsc --init

# 3. Compile (type-check + emit .js) – or watch for changes
npx tsc
npx tsc --watch

# 4. Type-check only (what CI runs; Create React App compiles via Babel)
npx tsc --noEmit

# In this project the "type-check" script runs exactly that: npm run typecheck`;

const compareRows: Array<[string, string, string]> = [
  ['Typing', 'Dynamic: types checked at runtime', 'Static: types checked at compile time'],
  ['Errors found', 'When the code runs (often in production)', 'In your editor, before you run anything'],
  ['Tooling', 'Basic autocomplete', 'Rich autocomplete, safe refactoring, inline docs'],
  ['Runs in browser', 'Directly', 'Compiled to JavaScript first (types are erased)'],
  ['Learning curve', 'Lower', 'Slightly higher, pays off in larger codebases'],
];

const why: Array<{ title: string; text: string }> = [
  { title: 'Catch bugs early', text: 'A typo or wrong argument becomes a red underline, not a production incident.' },
  { title: 'Self-documenting code', text: 'Interfaces describe the shape of your data right where it is used.' },
  { title: 'Safer refactoring', text: 'Rename a field and the compiler lists every place that needs updating.' },
  { title: 'Better teamwork', text: 'New developers learn the codebase faster from explicit contracts.' },
];

export default function TypeScriptPage(): JSX.Element {
  // useMemo with no deps: the demos are pure, so compute once.
  const basics = useMemo(basicsDemo, []);
  const fns = useMemo(functionsDemo, []);
  const models = useMemo(modelsDemo, []);
  const advanced = useMemo(advancedDemo, []);

  const intro: ReactNode = (
    <Grid container spacing={2} sx={{ mb: 4 }}>
      {why.map((w) => (
        <Grid item xs={12} sm={6} md={3} key={w.title}>
          <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderRadius: 3 }}>
            <Typography fontWeight={800} gutterBottom>{w.title}</Typography>
            <Typography variant="body2" color="text.secondary">{w.text}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <>
      <Typography variant="h4" gutterBottom>Introduction to TypeScript</Typography>
      <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 800 }}>
        TypeScript is JavaScript with a static type system on top. You write types, the compiler checks them,
        and everything is erased to plain JavaScript before it reaches the browser. The modules below are real
        <code> .ts </code> files in <code>src/lab/ts/</code>, type-checked by the compiler and executed live.
      </Typography>

      {intro}

      <Stack spacing={4}>
        <DemoCard title="TypeScript vs JavaScript" tag="Why TypeScript is used">
          <Box sx={{ overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {['', 'JavaScript', 'TypeScript'].map((h) => <TableCell key={h} sx={{ fontWeight: 800 }}>{h}</TableCell>)}
                </TableRow>
              </TableHead>
              <TableBody>
                {compareRows.map(([k, js, ts]) => (
                  <TableRow key={k}>
                    <TableCell sx={{ fontWeight: 700 }}>{k}</TableCell>
                    <TableCell>{js}</TableCell>
                    <TableCell>{ts}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </DemoCard>

        <DemoCard title="Setup & compilation" tag="tsc" description="From zero to a type-checked project in four commands.">
          <CodeBlock title="terminal" language="bash" code={setupCode} />
        </DemoCard>

        <Section title="TypeScript basics" tag="Annotations · primitives · arrays & tuples · enums · any / unknown / void / never"
          description="Annotate a variable with a colon and a type. The compiler then rejects anything that doesn't fit."
          file="basics.ts" code={basicsCode} rows={basics} />

        <Section title="Functions in TypeScript" tag="Typed · optional · default · return types"
          description="Parameters and return values are typed, so every call site is checked."
          file="functions.ts" code={functionsCode} rows={fns} />

        <Section title="Objects & interfaces" tag="Object types · interfaces · optional · readonly"
          description="Interfaces describe the shape of an object. Optional (?) and readonly modifiers fine-tune it."
          file="models.ts" code={modelsCode} rows={models} />

        <Section title="Advanced types" tag="Union · intersection · type aliases · literal types"
          description="Compose small types into precise ones, and let the compiler prove every case is handled."
          file="advanced.ts" code={advancedCode} rows={advanced} />
      </Stack>
    </>
  );
}
