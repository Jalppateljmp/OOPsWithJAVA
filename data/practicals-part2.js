/* =====================================================================
   Practicals Data — Part 2: Practicals 8 to 14
   Strictly populated from 2026-27-ODD-CEUE203-OOPJ-PracticalList.pdf
   Includes Milestone 1 (P08), Milestone 2 (P12), and Milestone 3 (P14)
   ===================================================================== */
window.OOP_DATA = window.OOP_DATA || {};
window.OOP_DATA.practicals = window.OOP_DATA.practicals || [];

window.OOP_DATA.practicals.push(
  /* ------------------------- PRACTICAL 8 ------------------------- */
  {
    id: "p8",
    number: 8,
    gitTag: "lab-08",
    title: "Custom Exception Hierarchy & try-with-resources",
    shortLabel: "Exceptions",
    co: "CO3",
    po: "PO3, PO4, PO5",
    milestone: "Milestone 1",
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["Custom Exceptions", "try-catch-finally", "throw/throws", "AutoCloseable", "Milestone 1"],
    relatedTopics: ["u5-t1", "u5-t3", "u5-t4", "u5-t5", "u5-t6"],
    aim: "Make MiniBank fault-tolerant by replacing boolean failure flags with a checked custom exception hierarchy (BankException, InsufficientFundsException with shortfall, AccountNotFoundException, InvalidAmountException), exception propagation in transfer(), and a try-with-resources AutoCloseable demo.",
    requirements: [
      "In package exception, create checked base BankException extends Exception, plus InsufficientFundsException (long shortfall), AccountNotFoundException, and InvalidAmountException.",
      "Change withdraw(long) to declare throws InsufficientFundsException, InvalidAmountException; deposit(long) throws InvalidAmountException for <= 0.",
      "Add transfer(Account to, long amount) using try, catch, and finally, re-throwing BankException when needed.",
      "In main, wrap calls in try-catch with friendly messages, include finally, and show one try-with-resources example with a custom AutoCloseable class."
    ],
    algorithm: [
      "<strong>Build checked exception hierarchy:</strong> <code>BankException extends Exception</code>; subclasses call <code>super(message)</code>.",
      "<strong>Enrich <code>InsufficientFundsException</code>:</strong> Store <code>private final long shortfall;</code> and expose <code>getShortfall()</code>.",
      "<strong>Guard deposit &amp; withdraw:</strong> Throw <code>InvalidAmountException</code> if <code>amount &lt;= 0</code>; throw <code>InsufficientFundsException(amount - balance)</code> if <code>amount &gt; balance</code>.",
      "<strong>Implement <code>transfer()</code>:</strong> Withdraw inside <code>try</code>, deposit into target, log/rethrow in <code>catch</code>, and print audit end in <code>finally</code>.",
      "<strong>Wrap session in <code>try (AuditSession s = new AuditSession())</code></strong> to prove automatic closing even when an exception fires."
    ],
    files: [
      {
        name: "exception/BankExceptions.java",
        code: `package exception;

// Checked base exception (extends Exception, NOT RuntimeException)
public class BankException extends Exception {
    public BankException(String message) { super(message); }
}

class InsufficientFundsException extends BankException {
    private final long shortfall;
    public InsufficientFundsException(long shortfall) {
        super("Withdrawal failed: short by " + shortfall);
        this.shortfall = shortfall;
    }
    public long getShortfall() { return shortfall; }
}

class AccountNotFoundException extends BankException {
    public AccountNotFoundException(String accNo) {
        super("Account not found: " + accNo);
    }
}

class InvalidAmountException extends BankException {
    public InvalidAmountException(long amount) {
        super("Amount must be positive, got: " + amount);
    }
}`
      },
      {
        name: "Lab08Main.java",
        code: `// Standalone single-file runnable version (copy exception classes into package exception/ for project repo)
class BankException extends Exception {
    BankException(String msg) { super(msg); }
}
class InsufficientFundsException extends BankException {
    private final long shortfall;
    InsufficientFundsException(long shortfall) {
        super("Withdrawal failed: short by " + shortfall);
        this.shortfall = shortfall;
    }
    long getShortfall() { return shortfall; }
}
class InvalidAmountException extends BankException {
    InvalidAmountException(long amt) { super("Invalid amount: " + amt + " (must be > 0)"); }
}

class SafeAccount {
    private final String id;
    private long balance;

    SafeAccount(String id, long balance) { this.id = id; this.balance = balance; }
    long getBalance() { return balance; }

    void deposit(long amount) throws InvalidAmountException {
        if (amount <= 0) throw new InvalidAmountException(amount);
        balance += amount;
    }

    void withdraw(long amount) throws InsufficientFundsException, InvalidAmountException {
        if (amount <= 0) throw new InvalidAmountException(amount);
        if (amount > balance) throw new InsufficientFundsException(amount - balance);
        balance -= amount;
    }

    void transfer(SafeAccount to, long amount) throws BankException {
        try {
            this.withdraw(amount);
            to.deposit(amount);
        } catch (BankException e) {
            System.out.println("[LOG] Transfer aborted: " + e.getMessage());
            throw e; // Re-throw to caller
        } finally {
            System.out.println("[AUDIT] Transfer attempt finished for " + id);
        }
    }
}

class AuditSession implements AutoCloseable {
    public void record(String msg) { System.out.println("[SESSION] " + msg); }
    @Override public void close() { System.out.println("[SESSION] Auto-closed cleanly!"); }
}

public class Lab08Main {
    public static void main(String[] args) {
        SafeAccount a = new SafeAccount("AC0001", 1000);
        SafeAccount b = new SafeAccount("AC0002", 500);

        try (AuditSession session = new AuditSession()) {
            session.record("Starting withdrawal of 5000 from AC0001");
            a.withdraw(5000);
        } catch (InsufficientFundsException e) {
            System.out.println(e.getMessage() + " (balance stays " + a.getBalance() + ")");
        } catch (BankException e) {
            System.out.println("Bank error: " + e.getMessage());
        } finally {
            System.out.println("Done handling request.");
        }

        try {
            a.transfer(b, 2000);
        } catch (BankException e) {
            System.out.println("Caller caught re-thrown exception.");
        }
    }
}`
      }
    ],
    sampleInput: `Account AC0001 with balance 1000 -> withdraw(5000)`,
    expectedOutput: `[SESSION] Starting withdrawal of 5000 from AC0001
[SESSION] Auto-closed cleanly!
Withdrawal failed: short by 4000 (balance stays 1000)
Done handling request.
[LOG] Transfer aborted: Withdrawal failed: short by 4000
[AUDIT] Transfer attempt finished for AC0001
Caller caught re-thrown exception.`,
    walkthrough: [
      { title: "Checked BankException", text: "Extending Exception (not RuntimeException) forces every caller to explicitly handle or declare banking failures." },
      { title: "shortfall field", text: "Gives callers structured diagnostic data (4000) instead of forcing fragile string parsing!" },
      { title: "finally + re-throw", text: "Audit logging in finally always executes even as BankException propagates outward to the caller." },
      { title: "try-with-resources", text: "AuditSession.close() runs BEFORE catch executes, guaranteeing zero resource leaks." }
    ],
    commonMistakes: [
      { title: "Catching BankException before InsufficientFundsException", fix: "Superclass catch makes subclass catch unreachable (compile error). Always order child before parent!" },
      { title: "Swallowing exceptions silently in catch {}", fix: "Never leave an empty catch block — always log, display a friendly message, or re-throw." }
    ],
    viva: [
      { q: "What is the difference between a checked and an unchecked exception?", a: "<strong>Checked exceptions</strong> (direct subclasses of <code>Exception</code>) are enforced at compile time (must catch or declare with <code>throws</code>). <strong>Unchecked exceptions</strong> extend <code>RuntimeException</code> and are not checked by the compiler." },
      { q: "What is the purpose of the finally block, and when does it run?", a: "<code>finally</code> holds mandatory cleanup code. It executes whether an exception is thrown, not thrown, caught, uncaught, or even if <code>return</code> runs inside <code>try</code>." },
      { q: "How does try-with-resources guarantee a resource is closed?", a: "Any object implementing <code>AutoCloseable</code> declared in <code>try (...)</code> has its <code>close()</code> method automatically invoked by compiler-generated bytecode on exit — preserving the original try exception if both throw." },
      { q: "Why store shortfall as a field in InsufficientFundsException?", a: "So callers (and UI/logs) can inspect <code>e.getShortfall()</code> programmatically instead of parsing text messages." }
    ],
    partA: [
      {
        title: "1. Guarded Calculator (GuardedCalc.java)",
        level: "Lab",
        requirements: ["Custom DivideByZeroException; catch invalid number input separately.", "Loop until valid calculation succeeds; finally logs each attempt."],
        expectedOutput: "Handles bad numbers & divide-by-zero cleanly and logs every attempt.",
        code: `import java.util.Scanner;

class DivideByZeroException extends Exception {
    DivideByZeroException() { super("Cannot divide by zero!"); }
}
public class GuardedCalc {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean done = false;
        while (!done) {
            try {
                System.out.print("Enter a, op (+ - * /), b: ");
                double a = Double.parseDouble(sc.next());
                String op = sc.next();
                double b = Double.parseDouble(sc.next());
                double res = switch (op) {
                    case "+" -> a + b;
                    case "-" -> a - b;
                    case "*" -> a * b;
                    case "/" -> { if (b == 0) throw new DivideByZeroException(); yield a / b; }
                    default  -> throw new IllegalArgumentException("Unknown op: " + op);
                };
                System.out.println("Result = " + res);
                done = true;
            } catch (NumberFormatException e) {
                System.out.println("Invalid number format. Try again.");
            } catch (DivideByZeroException | IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            } finally {
                System.out.println("[LOG] Calculation attempt completed.");
            }
        }
        sc.close();
    }
}`
      },
      {
        title: "2. Warehouse Stock Issue (WarehouseDemo.java)",
        level: "Lab",
        requirements: ["Warehouse.issue(item, qty) throws OutOfStockException (carrying shortfall) and InvalidQuantityException for qty <= 0.", "Process list of requests catching failures without stopping."],
        expectedOutput: "Reports each invalid/short request while processing remaining items.",
        code: `class OutOfStockException extends Exception {
    final int shortfall;
    OutOfStockException(String item, int shortBy) { super(item + " short by " + shortBy); this.shortfall = shortBy; }
}
class InvalidQuantityException extends Exception {
    InvalidQuantityException(int q) { super("Invalid qty: " + q); }
}
class Warehouse {
    private int stock = 10;
    void issue(String item, int qty) throws OutOfStockException, InvalidQuantityException {
        if (qty <= 0) throw new InvalidQuantityException(qty);
        if (qty > stock) throw new OutOfStockException(item, qty - stock);
        stock -= qty;
        System.out.println("Issued " + qty + " of " + item + " (left: " + stock + ")");
    }
}
public class WarehouseDemo {
    public static void main(String[] args) {
        Warehouse w = new Warehouse();
        for (int q : new int[]{4, -2, 8, 3}) {
            try { w.issue("USB Drive", q); }
            catch (OutOfStockException | InvalidQuantityException e) { System.out.println("Failed: " + e.getMessage()); }
        }
    }
}`
      },
      {
        title: "3. AutoCloseable Suppressed Exception Demo",
        level: "Advanced — Home",
        requirements: ["Prove close() always runs even when try throws AND that the original exception is reported (close exception suppressed)."],
        expectedOutput: "Prints original error plus suppressed close error.",
        code: `class FaultyDoor implements AutoCloseable {
    void enter() throws Exception { throw new Exception("Original try error!"); }
    public void close() throws Exception {
        System.out.println("Door.close() executed!");
        throw new Exception("Close error (suppressed)");
    }
}
public class AutoCloseDemo {
    public static void main(String[] args) {
        try (FaultyDoor d = new FaultyDoor()) { d.enter(); }
        catch (Exception e) {
            System.out.println("Reported  : " + e.getMessage());
            for (Throwable s : e.getSuppressed()) System.out.println("Suppressed: " + s.getMessage());
        }
    }
}`
      }
    ],
    supplementary: [
      "Add DailyLimitExceededException when a withdrawal exceeds a daily cap.",
      "Print the shortfall amount stored inside InsufficientFundsException."
    ],
    dataset: "No external dataset. Operations triggering each exception called in code.",
    applications: "Robust error handling in banking, payments, and fault-tolerant systems.",
    learningOutcome: "The student can build fault-tolerant code using custom exceptions and structured handling. (CO3)",
    postLab: "Commit and tag lab-08. Prepare for Milestone 1 demo (classes + validation + annotations + exceptions).",
    rubrics: "Part A – 20%. Part B (80%): Exception hierarchy – 35%; throw/throws in deposit/withdraw/transfer – 30%; try-catch-finally & try-with-resources – 15%; naming & viva – 20%."
  },

  /* ------------------------- PRACTICAL 9 ------------------------- */
  {
    id: "p9",
    number: 9,
    gitTag: "lab-09",
    title: "Multithreading, Race Condition & Synchronization",
    shortLabel: "Threads/Sync",
    co: "CO4",
    po: "PO5, PSO1",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["Thread", "Runnable", "join()", "Race Condition", "synchronized", "AtomicLong"],
    relatedTopics: ["u6-t1", "u6-t2", "u6-t3", "u6-t4"],
    aim: "Run 10 concurrent threads against a single shared MiniBank Account using AccountWorker (implements Runnable) to first witness a race condition (lost updates) and then fix it with synchronized.",
    requirements: [
      "Create AccountWorker implementing Runnable (Account account, int times, long amount); run() loops calling deposit(amount).",
      "In main, start ~10 threads against one account (balance 0), call join() on each, and print the wrong balance caused by race condition.",
      "Make deposit and withdraw synchronized (or use a private lock object) and re-run to confirm balance is exactly 10000 every time.",
      "Print thread names to observe the thread lifecycle."
    ],
    algorithm: [
      "<strong>Create a shared Account</strong> with two modes (or compare <code>depositUnsafe</code> vs <code>depositSafe</code>) starting at balance 0.",
      "<strong>Create <code>AccountWorker implements Runnable</code></strong> looping <code>times = 1000</code> deposits of <code>amount = 1</code>.",
      "<strong>Launch 10 threads</strong> named <code>Worker-1 .. Worker-10</code>, call <code>start()</code> on all 10 FIRST, then call <code>join()</code> on all 10 in a second loop!",
      "<strong>Compare outputs:</strong> Unsynchronized balance loses updates (&lt; 10000); synchronized balance is deterministically <code>10000</code>."
    ],
    files: [
      {
        name: "Lab09Main.java",
        code: `class ConcurrentAccount {
    private long balance = 0;
    private final Object lock = new Object();

    // UNSAFE: read-add-write is NOT atomic -> lost updates!
    public void depositUnsafe(long amount) {
        balance = balance + amount;
    }

    // SAFE: monitor lock allows only 1 thread inside at a time
    public void deposit(long amount) {
        synchronized (lock) {
            balance = balance + amount;
        }
    }

    public boolean withdraw(long amount) {
        synchronized (lock) {
            if (amount <= 0 || amount > balance) return false;
            balance -= amount;
            return true;
        }
    }

    public long getBalance() {
        synchronized (lock) { return balance; }
    }
}

class AccountWorker implements Runnable {
    private final ConcurrentAccount account;
    private final int times;
    private final long amount;
    private final boolean useSync;

    AccountWorker(ConcurrentAccount account, int times, long amount, boolean useSync) {
        this.account = account;
        this.times = times;
        this.amount = amount;
        this.useSync = useSync;
    }

    @Override
    public void run() {
        String name = Thread.currentThread().getName();
        System.out.println("  [" + name + "] STARTED");
        for (int i = 0; i < times; i++) {
            if (useSync) account.deposit(amount);
            else         account.depositUnsafe(amount);
        }
        System.out.println("  [" + name + "] FINISHED");
    }
}

public class Lab09Main {
    static long runTrial(boolean useSync) throws InterruptedException {
        ConcurrentAccount acc = new ConcurrentAccount();
        Thread[] threads = new Thread[10];
        for (int i = 0; i < threads.length; i++) {
            threads[i] = new Thread(new AccountWorker(acc, 1000, 1, useSync), "Worker-" + (i + 1));
            threads[i].start();
        }
        for (Thread t : threads) t.join(); // wait for ALL 10 threads
        return acc.getBalance();
    }

    public static void main(String[] args) throws InterruptedException {
        System.out.println("=== Run 1: WITHOUT synchronization ===");
        System.out.println("Unsafe balance (expected 10000): " + runTrial(false));

        System.out.println("\\n=== Run 2: WITH synchronization ===");
        System.out.println("Safe   balance (expected 10000): " + runTrial(true));
    }
}`
      }
    ],
    sampleInput: `10 threads, each calling deposit(1) 1,000 times on balance 0`,
    expectedOutput: `=== Run 1: WITHOUT synchronization ===
  [Worker-1] STARTED ... [Worker-10] FINISHED
Unsafe balance (expected 10000): 8742   // varies every run (< 10000)!

=== Run 2: WITH synchronization ===
  [Worker-1] STARTED ... [Worker-10] FINISHED
Safe   balance (expected 10000): 10000  // ALWAYS 10000!`,
    walkthrough: [
      { title: "Why 2 separate loops?", text: "Calling t.start() AND t.join() inside the SAME loop would run threads one-by-one sequentially — hiding the race condition!" },
      { title: "private final Object lock", text: "Locks a hidden monitor so external callers cannot accidentally synchronize on the Account object and stall it." },
      { title: "synchronized getBalance()", text: "Ensures memory visibility so reader threads always see the latest flushed value." }
    ],
    commonMistakes: [
      { title: "Calling join() right after start() in one loop", fix: "That forces sequential execution! Start all threads first, then join all threads in a second loop." },
      { title: "Calling worker.run() instead of new Thread(worker).start()", fix: "Calling run() executes on main — zero multithreading happens!" }
    ],
    viva: [
      { q: "What is a race condition, and why does it occur here?", a: "When multiple threads read-modify-write shared state without coordination. Because <code>balance = balance + 1</code> isn't atomic, two threads can read the same old value and overwrite each other's update." },
      { q: "What does the synchronized keyword do?", a: "It enforces mutual exclusion using an intrinsic monitor lock so only ONE thread at a time executes the protected critical section, and establishes memory visibility between threads." },
      { q: "What are the states in a thread's life cycle?", a: "<code>NEW</code> → <code>RUNNABLE</code> → <code>BLOCKED</code> / <code>WAITING</code> / <code>TIMED_WAITING</code> → <code>TERMINATED</code>." },
      { q: "How does AtomicLong fix this without synchronized?", a: "<code>AtomicLong.addAndGet(amount)</code> uses hardware-level lock-free Compare-And-Swap (CAS) instructions for atomic numeric updates." }
    ],
    partA: [
      {
        title: "1. Counter Race (CounterRace.java)",
        level: "Lab",
        requirements: ["Multiple threads increment shared counter many times; compare unsafe vs synchronized."],
        expectedOutput: "Unsafe < expected; synchronized == exact expected total.",
        code: `public class CounterRace {
    static int unsafe = 0, safe = 0;
    static synchronized void incSafe() { safe++; }
    public static void main(String[] args) throws InterruptedException {
        Thread[] ts = new Thread[5];
        for (int i = 0; i < 5; i++) {
            ts[i] = new Thread(() -> {
                for (int j = 0; j < 2000; j++) { unsafe++; incSafe(); }
            });
            ts[i].start();
        }
        for (Thread t : ts) t.join();
        System.out.println("Unsafe=" + unsafe + " | Safe=" + safe + " (expected 10000)");
    }
}`
      },
      {
        title: "2. Seat Booking Race (SeatRace.java)",
        level: "Lab",
        requirements: ["Shared seatsLeft=5 with 10 threads booking 1 seat each; show oversell vs synchronized exact 5."],
        expectedOutput: "Unsafe may sell >5 seats; synchronized sells EXACTLY 5.",
        code: `public class SeatRace {
    static int seats = 5;
    static synchronized boolean book() {
        if (seats > 0) { seats--; return true; }
        return false;
    }
    public static void main(String[] args) throws InterruptedException {
        Thread[] ts = new Thread[10];
        for (int i = 0; i < 10; i++) {
            ts[i] = new Thread(() -> {
                if (book()) System.out.println(Thread.currentThread().getName() + " BOOKED");
            }, "User-" + (i + 1));
            ts[i].start();
        }
        for (Thread t : ts) t.join();
        System.out.println("Remaining seats: " + seats);
    }
}`
      },
      {
        title: "3. Parallel Array Sum (Two Fixes)",
        level: "Advanced — Home",
        requirements: ["Split a large array across threads updating shared total; fix with synchronized AND AtomicLong and compare timings."],
        expectedOutput: "Both fixes print exact array sum; reports elapsed milliseconds.",
        code: `import java.util.concurrent.atomic.AtomicLong;
public class ParallelSum {
    public static void main(String[] args) throws InterruptedException {
        int[] data = new int[100_000];
        for (int i = 0; i < data.length; i++) data[i] = 1;
        AtomicLong sum = new AtomicLong();
        Thread t1 = new Thread(() -> { long local = 0; for (int i = 0; i < 50_000; i++) local += data[i]; sum.addAndGet(local); });
        Thread t2 = new Thread(() -> { long local = 0; for (int i = 50_000; i < 100_000; i++) local += data[i]; sum.addAndGet(local); });
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println("Exact sum = " + sum.get());
    }
}`
      }
    ],
    supplementary: [
      "Replace synchronized with an AtomicLong balance and compare results.",
      "Add withdrawing threads too and confirm the balance stays correct."
    ],
    dataset: "Threads & counts set in code (e.g., 10 threads, 1000 deposits of 1 each).",
    applications: "Any multi-user server — banking, ticketing, inventory management.",
    learningOutcome: "The student can create threads and protect shared data using synchronization. (CO4)",
    postLab: "Commit and tag lab-09. Record wrong balance before fix and exact balance after.",
    rubrics: "Part A – 20%. Part B (80%): Multithreaded deposits – 30%; race condition demo – 25%; sync fix – 30%; viva – 15%."
  },

  /* ------------------------- PRACTICAL 10 ------------------------- */
  {
    id: "p10",
    number: 10,
    gitTag: "lab-10",
    title: "Thread Pool, Producer-Consumer & Deadlock Prevention",
    shortLabel: "Concurrency",
    co: "CO4",
    po: "PO5, PO11, PSO1",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["ExecutorService", "wait/notify", "Producer-Consumer", "Deadlock", "Lock Ordering"],
    relatedTopics: ["u6-t5", "u6-t6", "u6-t7"],
    aim: "Build MiniBank's transaction engine using a fixed Thread Pool (TransactionProcessor), coordinate producer & consumer threads over a shared array buffer with wait()/notify(), and demonstrate both a deadlock and its consistent lock-ordering fix.",
    requirements: [
      "Create TransactionProcessor holding Executors.newFixedThreadPool(4) with submit(Runnable) calling execute() and stop() calling shutdown() + awaitTermination().",
      "Submit a batch of deposit/withdrawal Runnable tasks and wait for completion.",
      "Build a producer-consumer shared array buffer coordinated with wait() and notify() inside synchronized blocks.",
      "Demonstrate deadlock transferring A→B and B→A in opposite lock order, then fix it by always locking the smaller accountNumber first."
    ],
    algorithm: [
      "<strong>TransactionProcessor:</strong> Wrap <code>ExecutorService</code> of size 4; ensure <code>stop()</code> calls <code>shutdown()</code> and <code>awaitTermination()</code>.",
      "<strong>Bounded TxBuffer:</strong> Maintain circular array buffer + <code>count</code>, <code>head</code>, <code>tail</code>; use <code>while (count == cap) wait();</code> in <code>put()</code> and <code>while (count == 0) wait();</code> in <code>take()</code>.",
      "<strong>Deadlock fix:</strong> Compare <code>from.id.compareTo(to.id)</code> and ALWAYS acquire the smaller-ID monitor first, then the larger-ID monitor."
    ],
    files: [
      {
        name: "Lab10Main.java",
        code: `import java.util.concurrent.*;

class TransactionProcessor {
    private final ExecutorService pool = Executors.newFixedThreadPool(4);
    public void submit(Runnable task) { pool.execute(task); }
    public void stop() throws InterruptedException {
        pool.shutdown();
        pool.awaitTermination(10, TimeUnit.SECONDS);
    }
}

class TxBuffer {
    private final String[] buf;
    private int head = 0, tail = 0, count = 0;
    TxBuffer(int capacity) { buf = new String[capacity]; }

    public synchronized void produce(String tx) throws InterruptedException {
        while (count == buf.length) wait();
        buf[tail] = tx;
        tail = (tail + 1) % buf.length;
        count++;
        System.out.println("  [PRODUCER] Queued: " + tx);
        notifyAll();
    }

    public synchronized String consume() throws InterruptedException {
        while (count == 0) wait();
        String tx = buf[head];
        head = (head + 1) % buf.length;
        count--;
        System.out.println("  [CONSUMER] Processed: " + tx);
        notifyAll();
        return tx;
    }
}

class LockAccount {
    final String accountNumber;
    long balance;
    LockAccount(String id, long balance) { this.accountNumber = id; this.balance = balance; }

    // FIXED version: consistent lock ordering (smaller accountNumber first!)
    static void safeTransfer(LockAccount from, LockAccount to, long amt) {
        LockAccount first  = from.accountNumber.compareTo(to.accountNumber) < 0 ? from : to;
        LockAccount second = (first == from) ? to : from;
        synchronized (first) {
            synchronized (second) {
                if (from.balance >= amt) {
                    from.balance -= amt;
                    to.balance += amt;
                    System.out.println("  Transferred " + amt + " from " + from.accountNumber + " to " + to.accountNumber);
                }
            }
        }
    }
}

public class Lab10Main {
    public static void main(String[] args) throws InterruptedException {
        // 1. Thread Pool Batch
        System.out.println("=== 1. Thread Pool ===");
        TransactionProcessor proc = new TransactionProcessor();
        for (int i = 1; i <= 6; i++) {
            final int id = i;
            proc.submit(() -> System.out.println("  Tx#" + id + " handled by " + Thread.currentThread().getName()));
        }
        proc.stop();

        // 2. Producer-Consumer
        System.out.println("\\n=== 2. Producer-Consumer ===");
        TxBuffer buffer = new TxBuffer(2);
        Thread prod = new Thread(() -> {
            try { for (int i = 1; i <= 4; i++) buffer.produce("DEP " + (i * 100)); } catch (InterruptedException e) {}
        });
        Thread cons = new Thread(() -> {
            try { for (int i = 1; i <= 4; i++) buffer.consume(); } catch (InterruptedException e) {}
        });
        prod.start(); cons.start(); prod.join(); cons.join();

        // 3. Deadlock-free transfers (A->B and B->A concurrently)
        System.out.println("\\n=== 3. Deadlock-Free Transfers ===");
        LockAccount a = new LockAccount("AC0001", 1000);
        LockAccount b = new LockAccount("AC0002", 1000);
        Thread t1 = new Thread(() -> LockAccount.safeTransfer(a, b, 200));
        Thread t2 = new Thread(() -> LockAccount.safeTransfer(b, a, 300));
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println("Final -> AC0001=" + a.balance + ", AC0002=" + b.balance);
    }
}`
      }
    ],
    sampleInput: `Two concurrent transfers: A->B (200) and B->A (300); pool batch of 6 tasks; 4 buffered items`,
    expectedOutput: `=== 1. Thread Pool ===
  Tx#1 handled by pool-1-thread-1
  ... (reuses threads 1..4)

=== 2. Producer-Consumer ===
  [PRODUCER] Queued: DEP 100
  [CONSUMER] Processed: DEP 100
  ... (all 4 items processed, none lost)

=== 3. Deadlock-Free Transfers ===
  Transferred 200 from AC0001 to AC0002
  Transferred 300 from AC0002 to AC0001
Final -> AC0001=1100, AC0002=900`,
    walkthrough: [
      { title: "Executors.newFixedThreadPool(4)", text: "Caps thread creation to 4 reusable workers, protecting CPU & memory under batch spikes." },
      { title: "while (...) wait()", text: "Always re-checks the buffer condition after waking up to guard against spurious wakeups." },
      { title: "Ordered Locking", text: "Both A->B and B->A lock AC0001 BEFORE AC0002, making circular wait impossible." }
    ],
    commonMistakes: [
      { title: "Forgetting pool.shutdown()", fix: "The JVM hangs forever after main() finishes waiting on idle pool worker threads." },
      { title: "Using if instead of while around wait()", fix: "Another thread may change buffer state before a woken thread reacquires the lock." }
    ],
    viva: [
      { q: "Why is a thread pool better than creating a new thread per task?", a: "Reuses existing worker threads (eliminating OS thread creation/teardown cost), bounds concurrency cleanly, and manages task queues safely." },
      { q: "How do wait() and notify() coordinate two threads?", a: "<code>wait()</code> releases the object's monitor lock and pauses until another thread calls <code>notify()</code>/<code>notifyAll()</code> on that same object inside a synchronized block." },
      { q: "What causes a deadlock, and how does consistent lock ordering prevent it?", a: "Opposite lock acquisition (T1: A→B, T2: B→A) causes circular wait. Always locking resources in a single global order (e.g., smaller ID first) eliminates cycles completely." }
    ],
    partA: [
      {
        title: "1. Thread-Pool Runner (PoolRunner.java)",
        level: "Lab",
        requirements: ["Fixed pool of 3 submitting 10 Runnable tasks that print id and sleep briefly; shutdown & awaitTermination."],
        expectedOutput: "Observes only pool-1-thread-1..3 reused across all 10 tasks.",
        code: `import java.util.concurrent.*;
public class PoolRunner {
    public static void main(String[] args) throws InterruptedException {
        ExecutorService pool = Executors.newFixedThreadPool(3);
        for (int i = 1; i <= 10; i++) {
            int id = i;
            pool.execute(() -> {
                System.out.println("Task " + id + " -> " + Thread.currentThread().getName());
                try { Thread.sleep(80); } catch (InterruptedException e) {}
            });
        }
        pool.shutdown();
        pool.awaitTermination(5, TimeUnit.SECONDS);
    }
}`
      },
      {
        title: "2. Producer-Consumer (wait/notify)",
        level: "Lab",
        requirements: ["One producer adds numbers to a small shared buffer, one consumer removes them in order with none lost."],
        expectedOutput: "Every item produced is consumed in exact order.",
        code: `public class PCNumbers {
    static int item; static boolean ready = false;
    static synchronized void put(int x) throws InterruptedException {
        while (ready) PCNumbers.class.wait();
        item = x; ready = true; System.out.println("Put " + x); PCNumbers.class.notify();
    }
    static synchronized int get() throws InterruptedException {
        while (!ready) PCNumbers.class.wait();
        ready = false; System.out.println("Get " + item); PCNumbers.class.notify(); return item;
    }
    public static void main(String[] args) throws InterruptedException {
        Thread p = new Thread(() -> { try { for (int i = 1; i <= 5; i++) put(i); } catch (Exception e) {} });
        Thread c = new Thread(() -> { try { for (int i = 1; i <= 5; i++) get(); } catch (Exception e) {} });
        p.start(); c.start(); p.join(); c.join();
    }
}`
      },
      {
        title: "3. Deadlock Reproduction & Fix",
        level: "Advanced — Home",
        requirements: ["Reproduce deadlock locking 2 objects in opposite order, then fix with consistent order."],
        expectedOutput: "Opposite order hangs; fixed version completes cleanly.",
        code: `public class DeadlockDemo {
    static final Object R1 = new Object(), R2 = new Object();
    public static void main(String[] args) throws InterruptedException {
        // Safe order: both threads lock R1 THEN R2 (swap in t2 to reproduce hang!)
        Thread t1 = new Thread(() -> { synchronized (R1) { synchronized (R2) { System.out.println("T1 done"); } } });
        Thread t2 = new Thread(() -> { synchronized (R1) { synchronized (R2) { System.out.println("T2 done"); } } });
        t1.start(); t2.start(); t1.join(); t2.join();
    }
}`
      }
    ],
    supplementary: [
      "Print how many tasks each pool thread executed.",
      "Detect a long-running transfer and log a warning."
    ],
    dataset: "Batch of transactions created in code and submitted to the pool.",
    applications: "Batch processors, web-server request pools, job schedulers.",
    learningOutcome: "The student can run tasks on a thread pool, coordinate threads, and avoid deadlock. (CO4)",
    postLab: "Commit and tag lab-10. Demo deadlock first, then fixed version completing normally.",
    rubrics: "Part A – 20%. Part B (80%): Thread-pool – 30%; producer-consumer – 25%; deadlock created & fixed – 30%; viva – 15%."
  },

  /* ------------------------- PRACTICAL 11 ------------------------- */
  {
    id: "p11",
    number: 11,
    gitTag: "lab-11",
    title: "Persistence: Serialization, Transaction Log & NIO Reports",
    shortLabel: "File I/O & NIO",
    co: "CO5",
    po: "PO4, PO5, PSO1, PSO2",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["Serializable", "serialVersionUID", "transient", "ObjectOutputStream", "NIO Path/Files", "BufferedReader"],
    relatedTopics: ["u5-t6", "u7-t7"],
    aim: "Add persistence and end-of-day reporting to MiniBank: serialize/deserialize Account[] via ObjectOutputStream/ObjectInputStream, append logs with NIO Files.write, and walk the logs folder with Files.newDirectoryStream + BufferedReader + readAttributes to generate a summary report.",
    requirements: [
      "Make Account (subclasses & Customer) implement Serializable with private static final long serialVersionUID.",
      "Create StatePersister with save(Account[], Path) and Account[] load(Path) using try-with-resources.",
      "Create TransactionLog.append(Path, String) using Files.write with CREATE and APPEND.",
      "Create ReportGenerator walking logs/ with Files.newDirectoryStream, reading lines with BufferedReader, summing deposits & withdrawals, reading file attributes (size, lastModified), and writing summary report.",
      "In main, save, reload, print accounts, then generate and print the report."
    ],
    algorithm: [
      "<strong>Create directories</strong> safely via <code>Files.createDirectories(dataDir)</code>.",
      "<strong>Serialize:</strong> Wrap <code>ObjectOutputStream</code> over <code>Files.newOutputStream(file)</code> inside try-with-resources.",
      "<strong>Append logs:</strong> Call <code>Files.write(logFile, (line + System.lineSeparator()).getBytes(), CREATE, APPEND)</code>.",
      "<strong>Generate report:</strong> Iterate <code>Files.newDirectoryStream(logsDir, \"*.log\")</code>, read each line with <code>Files.newBufferedReader()</code>, parse DEPOSIT/WITHDRAW amounts, fetch size/time via <code>Files.readAttributes()</code>, write summary file."
    ],
    files: [
      {
        name: "Lab11Main.java",
        code: `import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.nio.file.attribute.BasicFileAttributes;

class PersistAccount implements Serializable {
    private static final long serialVersionUID = 1L;
    final String accountNumber;
    final String ownerName;
    final long balance;
    transient String sessionOtp; // NOT saved to disk!

    PersistAccount(String id, String owner, long bal, String otp) {
        this.accountNumber = id; this.ownerName = owner; this.balance = bal; this.sessionOtp = otp;
    }
    @Override public String toString() {
        return accountNumber + " | " + ownerName + " | " + balance + " | otp=" + sessionOtp;
    }
}

class StatePersister {
    public static void save(PersistAccount[] accounts, Path file) throws IOException {
        Files.createDirectories(file.getParent());
        try (ObjectOutputStream oos = new ObjectOutputStream(Files.newOutputStream(file))) {
            oos.writeObject(accounts);
        }
    }
    public static PersistAccount[] load(Path file) throws IOException, ClassNotFoundException {
        try (ObjectInputStream ois = new ObjectInputStream(Files.newInputStream(file))) {
            return (PersistAccount[]) ois.readObject();
        }
    }
}

class TransactionLog {
    public static void append(Path file, String line) throws IOException {
        Files.createDirectories(file.getParent());
        Files.writeString(file, line + System.lineSeparator(), StandardCharsets.UTF_8,
            StandardOpenOption.CREATE, StandardOpenOption.APPEND);
    }
}

class ReportGenerator {
    public static String generate(Path logsDir, Path reportFile) throws IOException {
        long deposits = 0, withdrawals = 0;
        StringBuilder details = new StringBuilder("=== MiniBank EOD Report ===\\n");

        try (DirectoryStream<Path> stream = Files.newDirectoryStream(logsDir, "*.log")) {
            for (Path log : stream) {
                BasicFileAttributes attrs = Files.readAttributes(log, BasicFileAttributes.class);
                if (attrs.size() == 0) continue;
                details.append("File: ").append(log.getFileName())
                       .append(" (size=").append(attrs.size())
                       .append("B, modified=").append(attrs.lastModifiedTime()).append(")\\n");
                try (BufferedReader br = Files.newBufferedReader(log, StandardCharsets.UTF_8)) {
                    String line;
                    while ((line = br.readLine()) != null) {
                        String[] p = line.trim().split("\\\\s+");
                        if (p.length == 3) {
                            long amt = Long.parseLong(p[2]);
                            if (p[0].equalsIgnoreCase("DEPOSIT")) deposits += amt;
                            else if (p[0].equalsIgnoreCase("WITHDRAW")) withdrawals += amt;
                        }
                    }
                }
            }
        }
        details.append("Total Deposits    : ").append(deposits).append("\\n");
        details.append("Total Withdrawals : ").append(withdrawals).append("\\n");
        details.append("Net Change        : ").append(deposits - withdrawals).append("\\n");
        Files.writeString(reportFile, details.toString(), StandardCharsets.UTF_8);
        return details.toString();
    }
}

public class Lab11Main {
    public static void main(String[] args) throws Exception {
        Path dat = Path.of("data", "accounts.dat");
        Path log = Path.of("data", "logs", "today.log");
        Path rep = Path.of("data", "report.txt");

        PersistAccount[] saved = {
            new PersistAccount("AC0001", "Riya", 5000, "9911"),
            new PersistAccount("AC0002", "Aarav", 2000, "8822"),
            new PersistAccount("AC0003", "Diya", 9000, "7733")
        };
        StatePersister.save(saved, dat);

        PersistAccount[] loaded = StatePersister.load(dat);
        System.out.println("=== Reloaded Accounts ===");
        for (PersistAccount a : loaded) System.out.println(a); // otp prints null!

        Files.deleteIfExists(log);
        TransactionLog.append(log, "DEPOSIT AC0001 500");
        TransactionLog.append(log, "WITHDRAW AC0002 200");
        System.out.println("\\n" + ReportGenerator.generate(log.getParent(), rep));
    }
}`
      }
    ],
    sampleInput: `3 accounts saved to data/accounts.dat; log lines "DEPOSIT AC0001 500", "WITHDRAW AC0002 200"`,
    expectedOutput: `=== Reloaded Accounts ===
AC0001 | Riya | 5000 | otp=null
AC0002 | Aarav | 2000 | otp=null
AC0003 | Diya | 9000 | otp=null

=== MiniBank EOD Report ===
File: today.log (size=39B, modified=...)
Total Deposits    : 500
Total Withdrawals : 200
Net Change        : 300`,
    walkthrough: [
      { title: "serialVersionUID = 1L", text: "Locks class version compatibility so future harmless edits don't break loading old .dat files with InvalidClassException." },
      { title: "transient sessionOtp", text: "Sensitive temporary values are skipped during save and come back as null on reload." },
      { title: "DirectoryStream + readAttributes", text: "Streams matching *.log files lazily without loading whole folders into memory and fetches size/timestamps cleanly." }
    ],
    commonMistakes: [
      { title: "Forgetting Serializable on a nested field (e.g., Customer.Address)", fix: "Every non-transient field type inside a Serializable class must ALSO implement Serializable (else NotSerializableException)!" },
      { title: "Committing generated data/ files to git", fix: "Add data/ and *.dat to .gitignore before committing lab-11." }
    ],
    viva: [
      { q: "What does it mean for a class to be Serializable, and why add serialVersionUID?", a: "<code>Serializable</code> is a marker interface authorizing JVM byte-stream conversion. <code>serialVersionUID</code> uniquely versions the class layout so deserialization verifies compatibility." },
      { q: "What is the difference between a byte stream and a character stream?", a: "Byte streams (<code>InputStream/OutputStream</code>) handle raw 8-bit binary data (images, objects). Character streams (<code>Reader/Writer</code>) handle 16-bit Unicode text with proper encoding." },
      { q: "How does NIO's Path/Files API differ from the old File class, and how is a directory stream iterated?", a: "<code>Path/Files</code> throws informative <code>IOException</code>s, supports attributes &amp; atomic ops, and uses lazy <code>try (DirectoryStream&lt;Path&gt; s = Files.newDirectoryStream(dir))</code> inside enhanced for-each." }
    ],
    partA: [
      {
        title: "1. Save/Load Serializable Array (with transient)",
        level: "Lab",
        requirements: ["Save array with ObjectOutputStream, reload with ObjectInputStream, show transient field resets to null/0."],
        expectedOutput: "Saved fields survive; transient field is null.",
        code: `import java.io.*;
class Note implements Serializable {
    private static final long serialVersionUID = 1L;
    String text; transient String secret;
    Note(String t, String s) { text = t; secret = s; }
}
public class SaveLoadDemo {
    public static void main(String[] args) throws Exception {
        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("notes.dat"))) {
            oos.writeObject(new Note[]{ new Note("Hello", "pw123") });
        }
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream("notes.dat"))) {
            Note[] arr = (Note[]) ois.readObject();
            System.out.println(arr[0].text + " | secret=" + arr[0].secret);
        }
    }
}`
      },
      {
        title: "2. NIO Log Analyzer",
        level: "Lab",
        requirements: ["Use Path/Files to read lines across text files, count total lines & keyword hits, print file size."],
        expectedOutput: "Prints file sizes, total lines, and keyword match count.",
        code: `import java.nio.file.*;
public class LogAnalyzer {
    public static void main(String[] args) throws Exception {
        String kw = "ERROR"; long total = 0, hits = 0;
        try (DirectoryStream<Path> ds = Files.newDirectoryStream(Path.of("."), "*.txt")) {
            for (Path p : ds) {
                System.out.println(p.getFileName() + " size=" + Files.size(p));
                for (String line : Files.readAllLines(p)) { total++; if (line.contains(kw)) hits++; }
            }
        }
        System.out.println("Lines=" + total + ", Matches=" + hits);
    }
}`
      },
      {
        title: "3. Folder Tree Report (Files.walk)",
        level: "Advanced — Home",
        requirements: ["Walk a folder tree with NIO and write summary of name, size, modified time to a file."],
        expectedOutput: "Creates tree_report.txt listing every file under the directory.",
        code: `import java.nio.file.*;
public class TreeReport {
    public static void main(String[] args) throws Exception {
        StringBuilder sb = new StringBuilder();
        try (var stream = Files.walk(Path.of("."))) {
            stream.filter(Files::isRegularFile).forEach(p -> {
                try { sb.append(p).append(" | ").append(Files.size(p)).append("B | ").append(Files.getLastModifiedTime(p)).append("\\n"); }
                catch (Exception e) {}
            });
        }
        Files.writeString(Path.of("tree_report.txt"), sb.toString());
        System.out.println("Report written.");
    }
}`
      }
    ],
    supplementary: [
      "Mark one field transient and show it is not saved.",
      "Skip files that are empty or do not end with .log when generating the report."
    ],
    dataset: "Program creates data/ folder, accounts.dat, and logs/ at runtime.",
    applications: "Saving application state, audit logging, and end-of-day reporting.",
    learningOutcome: "The student can persist objects to files, reload them, and summarise log data using NIO. (CO5)",
    postLab: "Commit and tag lab-11 (do not commit generated data files!).",
    rubrics: "Part A – 20%. Part B (80%): Serializable model & save/load – 35%; log – 15%; NIO report – 30%; naming & viva – 20%."
  },

  /* ------------------------- PRACTICAL 12 ------------------------- */
  {
    id: "p12",
    number: 12,
    gitTag: "lab-12",
    title: "Collections Framework: AccountStore, Sorting & ConcurrentHashMap",
    shortLabel: "Collections",
    co: "CO6",
    po: "PO5, PSO1, PSO2",
    milestone: "Milestone 2",
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["HashMap", "ArrayList", "Comparable", "Comparator", "ConcurrentHashMap", "Milestone 2"],
    relatedTopics: ["u7-t3", "u7-t4", "u7-t5", "u7-t6"],
    aim: "Upgrade MiniBank storage from fixed arrays to the Collections Framework: HashMap<String, Account> inside AccountStore, ArrayList<String> transaction history, sorting via Comparator and Comparable, and ConcurrentHashMap for thread-safe access.",
    requirements: [
      "Create AccountStore keeping accounts in HashMap<String, Account> keyed by accountNumber with add(), get(), and getAll().",
      "Keep transaction history in an ArrayList<String>.",
      "Add sortedByBalance() returning ArrayList<Account> sorted with a Comparator (highest first).",
      "Make Account implement Comparable<Account> comparing account numbers in compareTo().",
      "Use ConcurrentHashMap for shared accounts in TransactionProcessor.",
      "In main, add accounts (5000, 2000, 9000) and print them sorted by balance."
    ],
    algorithm: [
      "<strong>Implement <code>Comparable&lt;Account&gt;</code>:</strong> Natural order compares <code>accountNumber</code> lexicographically.",
      "<strong>Build <code>AccountStore</code>:</strong> O(1) lookup via <code>HashMap&lt;String, Account&gt;</code> + chronological log via <code>ArrayList&lt;String&gt;</code>.",
      "<strong>Copy before sorting:</strong> <code>ArrayList&lt;Account&gt; list = new ArrayList&lt;&gt;(map.values());</code> then sort with <code>Comparator.comparingLong(Account::getBalance).reversed()</code>.",
      "<strong>Thread-safe store:</strong> Back concurrent worker access with <code>ConcurrentHashMap&lt;String, Account&gt;</code>."
    ],
    files: [
      {
        name: "Lab12Main.java",
        code: `import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

class StoreAccount implements Comparable<StoreAccount> {
    private final String accountNumber;
    private final String ownerName;
    private final long balance;

    StoreAccount(String id, String owner, long balance) {
        this.accountNumber = id; this.ownerName = owner; this.balance = balance;
    }
    public String getAccountNumber() { return accountNumber; }
    public long getBalance()         { return balance; }

    @Override public int compareTo(StoreAccount other) {
        return this.accountNumber.compareTo(other.accountNumber); // natural order
    }
    @Override public String toString() {
        return accountNumber + " | " + ownerName + " | " + balance;
    }
}

class AccountStore {
    private final Map<String, StoreAccount> map = new HashMap<>();
    private final List<String> history = new ArrayList<>();

    public void add(StoreAccount acc) {
        map.put(acc.getAccountNumber(), acc);
        history.add("ADDED " + acc.getAccountNumber());
    }
    public StoreAccount get(String accNo) { return map.get(accNo); }
    public Collection<StoreAccount> getAll() { return map.values(); }
    public List<String> getHistory() { return history; }

    public ArrayList<StoreAccount> sortedByBalance() {
        ArrayList<StoreAccount> copy = new ArrayList<>(map.values());
        copy.sort(Comparator.comparingLong(StoreAccount::getBalance).reversed());
        return copy;
    }
}

public class Lab12Main {
    public static void main(String[] args) {
        AccountStore store = new AccountStore();
        store.add(new StoreAccount("AC0001", "Riya", 5000));
        store.add(new StoreAccount("AC0002", "Aarav", 2000));
        store.add(new StoreAccount("AC0003", "Diya", 9000));

        System.out.println("Lookup AC0002: " + store.get("AC0002"));
        System.out.println("\\n=== Sorted by Balance (Highest First) ===");
        for (StoreAccount a : store.sortedByBalance()) System.out.println("  " + a);

        List<StoreAccount> natural = new ArrayList<>(store.getAll());
        Collections.sort(natural); // Uses Comparable.compareTo()
        System.out.println("\\n=== Natural Order (Account Number) ===");
        for (StoreAccount a : natural) System.out.println("  " + a);

        // Thread-safe map for TransactionProcessor
        ConcurrentHashMap<String, StoreAccount> shared = new ConcurrentHashMap<>();
        store.getAll().forEach(a -> shared.put(a.getAccountNumber(), a));
        System.out.println("\\nConcurrentHashMap size: " + shared.size());
    }
}`
      }
    ],
    sampleInput: `Three accounts added with balances 5000, 2000, and 9000; lookup AC0002`,
    expectedOutput: `Lookup AC0002: AC0002 | Aarav | 2000

=== Sorted by Balance (Highest First) ===
  AC0003 | Diya | 9000
  AC0001 | Riya | 5000
  AC0002 | Aarav | 2000

=== Natural Order (Account Number) ===
  AC0001 | Riya | 5000
  AC0002 | Aarav | 2000
  AC0003 | Diya | 9000

ConcurrentHashMap size: 3`,
    walkthrough: [
      { title: "HashMap keyed by ID", text: "Replaces O(n) array linear search with instant O(1) lookup by accountNumber." },
      { title: "Comparable vs Comparator", text: "Account owns one natural order (compareTo by ID); AccountStore adds a custom Comparator (by balance descending) without touching Account." },
      { title: "ConcurrentHashMap", text: "Safely handles concurrent reads/writes from TransactionProcessor threads without corrupting buckets." }
    ],
    commonMistakes: [
      { title: "Forgetting .reversed() on balance comparator", fix: "Comparator.comparingLong sorts ascending (2000, 5000, 9000); add .reversed() for highest-first!" },
      { title: "Using HashMap in multi-threaded pool", fix: "HashMap is not thread-safe and can lose updates/throw errors; use ConcurrentHashMap." }
    ],
    viva: [
      { q: "What is the difference between a List, a Set and a Map?", a: "<code>List</code>: ordered sequence allowing duplicates. <code>Set</code>: unique elements only (no duplicates). <code>Map</code>: key-value pairs with unique keys (does NOT extend <code>Collection</code>)." },
      { q: "When do you use a HashMap versus a TreeMap?", a: "Use <code>HashMap</code> for fastest O(1) lookups with no order guarantee; use <code>TreeMap</code> when keys must stay sorted automatically (O(log n))." },
      { q: "What is the difference between Comparable and Comparator?", a: "<code>Comparable</code> (<code>java.lang</code>, <code>compareTo</code>) defines ONE natural ordering inside the class. <code>Comparator</code> (<code>java.util</code>, <code>compare</code>) defines external/multiple custom orderings." }
    ],
    partA: [
      {
        title: "1. Word Frequency (WordFreq.java)",
        level: "Lab",
        requirements: ["Count words in a HashMap and print sorted by frequency (highest first) using Comparator."],
        expectedOutput: "Prints word: count sorted descending.",
        code: `import java.util.*;
public class WordFreq {
    public static void main(String[] args) {
        String text = "java oop java collections map java list oop";
        Map<String, Integer> freq = new HashMap<>();
        for (String w : text.split("\\\\s+")) freq.merge(w, 1, Integer::sum);
        List<Map.Entry<String, Integer>> list = new ArrayList<>(freq.entrySet());
        list.sort(Map.Entry.<String, Integer>comparingByValue().reversed());
        for (var e : list) System.out.println(e.getKey() + ": " + e.getValue());
    }
}`
      },
      {
        title: "2. Unique Visitors (UniqueVisitors.java)",
        level: "Lab",
        requirements: ["HashSet for unique count + LinkedHashSet for first-seen order; print count and first 3 names."],
        expectedOutput: "Prints exact unique count and first three distinct visitors.",
        code: `import java.util.*;
public class UniqueVisitors {
    public static void main(String[] args) {
        List<String> logins = Arrays.asList("riya", "aarav", "riya", "diya", "kabir", "aarav");
        Set<String> unique = new HashSet<>(logins);
        Set<String> ordered = new LinkedHashSet<>(logins);
        System.out.println("Unique count: " + unique.size());
        ordered.stream().limit(3).forEach(System.out::println);
    }
}`
      },
      {
        title: "3. Leaderboard Top-N (Tie-broken by Name)",
        level: "Advanced — Home",
        requirements: ["Hold player scores in Map; print top-N sorted by score descending, ties broken alphabetically by name."],
        expectedOutput: "Sorted leaderboard with clean tie-breaking.",
        code: `import java.util.*;
public class Leaderboard {
    public static void main(String[] args) {
        Map<String, Integer> scores = Map.of("Riya", 90, "Aarav", 95, "Diya", 90, "Kabir", 80);
        List<Map.Entry<String, Integer>> board = new ArrayList<>(scores.entrySet());
        board.sort(Comparator.comparingInt(Map.Entry<String, Integer>::getValue).reversed()
                             .thenComparing(Map.Entry::getKey));
        board.stream().limit(3).forEach(e -> System.out.println(e.getKey() + " -> " + e.getValue()));
    }
}`
      }
    ],
    supplementary: [
      "Add a method returning all accounts with a balance above a given value.",
      "Use a TreeMap so accounts are kept in sorted key order."
    ],
    dataset: "Three sample accounts added in code.",
    applications: "In-memory stores, caching, indexing, and choosing the right collection.",
    learningOutcome: "The student can store, retrieve and sort objects using the Collections Framework. (CO6)",
    postLab: "Commit and tag lab-12. Prepare for Milestone 2 demo (persistence + collections).",
    rubrics: "Part A – 20%. Part B (80%): Map store & ArrayList history – 35%; sorting Comparable/Comparator – 25%; ConcurrentHashMap – 15%; naming & viva – 25%."
  },

  /* ------------------------- PRACTICAL 13 ------------------------- */
  {
    id: "p13",
    number: 13,
    gitTag: "lab-13",
    title: "Generic Repository<T> with @Id Reflection & Bounds",
    shortLabel: "Generics",
    co: "CO6",
    po: "PO4, PO5, PSO1, PSO2",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["Generics", "Repository<T>", "@Id Reflection", "@SafeVarargs", "Bounded Type"],
    relatedTopics: ["u4-t8", "u7-t1", "u7-t2"],
    aim: "Generalize MiniBank storage into a reusable generic Repository<T> backed by HashMap<String, T> that discovers each entity's key via @Id reflection, plus @SafeVarargs saveAll(T...) and a bounded numeric helper <N extends Number> average(N[]).",
    requirements: [
      "Create generic Repository<T> holding HashMap<String, T> with save(T), findById(String), ArrayList<T> findAll(), and delete(String).",
      "Inside save(), find the field annotated @Id (from Practical 7) by reflection and use its value as the map key.",
      "Add @SafeVarargs saveAll(T... items) saving several objects at once.",
      "Add bounded generic static <N extends Number> double average(N[] values).",
      "In main, reuse Repository for BOTH Account and Customer objects without modifying Repository!"
    ],
    algorithm: [
      "<strong>Write <code>extractId(T entity)</code>:</strong> Walk <code>entity.getClass().getDeclaredFields()</code> (and superclasses if inherited!), find <code>@Id</code>, call <code>setAccessible(true)</code>, return <code>String.valueOf(f.get(entity))</code>.",
      "<strong>CRUD methods:</strong> <code>save</code> puts under extracted key, <code>findById</code> returns <code>map.get(id)</code>, <code>findAll</code> returns <code>new ArrayList&lt;&gt;(map.values())</code>, <code>delete</code> checks <code>map.remove(id) != null</code>.",
      "<strong>Add <code>@SafeVarargs public final void saveAll(T... items)</code></strong> (note: must be <code>final</code> or <code>static</code> or <code>private</code>!).",
      "<strong>Add <code>&lt;N extends Number&gt; double average(N[] vals)</code></strong> demonstrating upper-bounded generics."
    ],
    files: [
      {
        name: "Lab13Main.java",
        code: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
@interface Id {}

class Repository<T> {
    private final Map<String, T> store = new HashMap<>();

    private String extractId(T entity) {
        Class<?> cls = entity.getClass();
        while (cls != null) {
            for (Field f : cls.getDeclaredFields()) {
                if (f.isAnnotationPresent(Id.class)) {
                    f.setAccessible(true);
                    try {
                        Object key = f.get(entity);
                        if (key == null) throw new IllegalStateException("@Id field is null");
                        return key.toString();
                    } catch (IllegalAccessException e) {
                        throw new RuntimeException(e);
                    }
                }
            }
            cls = cls.getSuperclass(); // also finds @Id declared in abstract parent Account!
        }
        throw new IllegalArgumentException("No @Id field found on " + entity.getClass().getSimpleName());
    }

    public T save(T entity) {
        store.put(extractId(entity), entity);
        return entity;
    }

    @SafeVarargs
    public final void saveAll(T... items) {
        for (T item : items) save(item);
    }

    public T findById(String id)       { return store.get(id); }
    public ArrayList<T> findAll()      { return new ArrayList<>(store.values()); }
    public boolean delete(String id)   { return store.remove(id) != null; }
    public int size()                  { return store.size(); }

    public static <N extends Number> double average(N[] values) {
        double sum = 0.0;
        for (N v : values) sum += v.doubleValue();
        return values.length == 0 ? 0.0 : sum / values.length;
    }
}

class RepoAccount {
    @Id private final String accountNumber;
    private final String owner;
    private final long balance;
    RepoAccount(String id, String owner, long bal) { accountNumber = id; this.owner = owner; balance = bal; }
    @Override public String toString() { return accountNumber + " | " + owner + " | " + balance; }
}

class RepoCustomer {
    @Id private final String customerId;
    private final String name;
    RepoCustomer(String id, String name) { customerId = id; this.name = name; }
    @Override public String toString() { return customerId + " | " + name; }
}

public class Lab13Main {
    public static void main(String[] args) {
        Repository<RepoAccount> accRepo = new Repository<>();
        accRepo.saveAll(
            new RepoAccount("AC0001", "Riya", 5000),
            new RepoAccount("AC0002", "Aarav", 2000),
            new RepoAccount("AC0003", "Diya", 9000)
        );
        System.out.println("Find AC0002: " + accRepo.findById("AC0002"));
        System.out.println("All accounts: " + accRepo.findAll());

        // Exact same Repository<T> reused for Customer!
        Repository<RepoCustomer> custRepo = new Repository<>();
        custRepo.save(new RepoCustomer("CUST101", "Riya"));
        System.out.println("Find CUST101: " + custRepo.findById("CUST101"));

        System.out.println("Average Integer[]: " + Repository.average(new Integer[]{10, 20, 30}));
        System.out.println("Average Double[] : " + Repository.average(new Double[]{2.5, 5.5}));
    }
}`
      }
    ],
    sampleInput: `Three Accounts saved in Repository<Account>; one Customer saved in Repository<Customer>`,
    expectedOutput: `Find AC0002: AC0002 | Aarav | 2000
All accounts: [AC0001 | Riya | 5000, AC0002 | Aarav | 2000, AC0003 | Diya | 9000]
Find CUST101: CUST101 | Riya
Average Integer[]: 20.0
Average Double[] : 4.0`,
    walkthrough: [
      { title: "Walking superclasses", text: "In MiniBank, @Id lives on abstract parent Account while objects are SavingsAccount/CurrentAccount — walking getSuperclass() ensures @Id is always found!" },
      { title: "@SafeVarargs + final", text: "Suppresses unchecked generic array creation warnings safely; Java requires @SafeVarargs methods to be final, static, or private." },
      { title: "<N extends Number>", text: "Guarantees compile-time access to doubleValue() and blocks invalid calls like average(new String[]{\"a\"})." }
    ],
    commonMistakes: [
      { title: "Only checking getClass().getDeclaredFields()", fix: "If @Id is declared in abstract Account, calling getDeclaredFields() on SavingsAccount misses it! Walk up getSuperclass()." },
      { title: "Missing 'final' on @SafeVarargs instance method", fix: "javac rejects @SafeVarargs on overridable methods." }
    ],
    viva: [
      { q: "What problem do generics solve compared with using Object?", a: "Generics catch type mismatches at <strong>compile time</strong>, eliminate verbose manual casts, and prevent runtime <code>ClassCastException</code>s while keeping code reusable." },
      { q: "What is a bounded type parameter, and why is <N extends Number> useful?", a: "It restricts type arguments to <code>Number</code> or its subclasses (Integer, Double, Long), allowing you to call <code>doubleValue()</code> safely and rejecting non-numbers like String." },
      { q: "What is type erasure?", a: "The compiler checks generic types at compile time and strips (erases) them from bytecode, replacing <code>T</code> with <code>Object</code> (or its upper bound) with hidden casts inserted." }
    ],
    partA: [
      {
        title: "1. Generic Box<T>, Pair<A,B> & firstOf()",
        level: "Lab",
        requirements: ["Generic Box<T> get/set, Pair<A,B>, and generic method returning first element of any array."],
        expectedOutput: "Works cleanly across String, Integer, Double with zero casts.",
        code: `class Box<T> { private T v; void set(T v) { this.v = v; } T get() { return v; } }
class Pair<A, B> { final A first; final B second; Pair(A a, B b) { first = a; second = b; } }
public class GenericContainers {
    static <T> T first(T[] arr) { return arr[0]; }
    public static void main(String[] args) {
        Box<String> b = new Box<>(); b.set("MiniBank");
        Pair<String, Integer> p = new Pair<>("Roll", 64);
        System.out.println(b.get() + " | " + p.first + "=" + p.second + " | first=" + first(new Integer[]{7,8,9}));
    }
}`
      },
      {
        title: "2. Bounded Stats average(N[])",
        level: "Lab",
        requirements: ["<N extends Number> double average(N[] values) tested on Integer[], Double[], Long[]."],
        expectedOutput: "Computes exact averages for all numeric arrays.",
        code: `public class BoundedStats {
    static <N extends Number> double average(N[] vals) {
        double s = 0; for (N v : vals) s += v.doubleValue(); return s / vals.length;
    }
    public static void main(String[] args) {
        System.out.println(average(new Integer[]{10, 20, 30}));
        System.out.println(average(new Double[]{1.5, 3.5}));
        System.out.println(average(new Long[]{100L, 200L}));
    }
}`
      },
      {
        title: "3. Generic Array-Backed Stack<T>",
        level: "Advanced — Home",
        requirements: ["Implement generic Stack<T> backed by array, reuse for 2 types, handle empty pop safely."],
        expectedOutput: "Pushes/pops Strings and Integers cleanly; throws on empty.",
        code: `import java.util.*;
class GenStack<T> {
    private final List<T> data = new ArrayList<>();
    void push(T item) { data.add(item); }
    T pop() { if (data.isEmpty()) throw new NoSuchElementException("Empty!"); return data.remove(data.size() - 1); }
    public static void main(String[] args) {
        GenStack<String> s = new GenStack<>(); s.push("A"); s.push("B");
        System.out.println("Pop: " + s.pop());
    }
}`
      }
    ],
    supplementary: [
      "Create a Repository<Customer> and reuse the same class without changes.",
      "Add a method returning the number of stored items."
    ],
    dataset: "Account and Customer objects saved in code.",
    applications: "Generic repositories (Spring Data, JPA) and JDK collections.",
    learningOutcome: "The student can write reusable, type-safe components using generics. (CO6)",
    postLab: "Commit and tag lab-13. Confirm Repository works for both Account and Customer.",
    rubrics: "Part A – 20%. Part B (80%): Generic Repository CRUD – 40%; @Id reflection – 20%; bounded/varargs – 20%; naming & viva – 20%."
  },

  /* ------------------------- PRACTICAL 14 ------------------------- */
  {
    id: "p14",
    number: 14,
    gitTag: "lab-14",
    title: "Final Capstone: BankService, Full MiniBank, JUnit 5 & JAR",
    shortLabel: "Capstone",
    co: "CO1–CO6",
    po: "PO3, PO5, PO11, PSO1, PSO2",
    milestone: "Milestone 3",
    tools: "JDK 17+, GitHub Codespaces (or local IDE), JUnit 5, command line (javac, jar, java), git",
    hours: "2 hrs impl • ~3 hrs total (capstone)",
    conceptTags: ["Layered Architecture", "BankService", "JUnit 5", "@Test", "Concurrency", "Persistence", "JAR", "Milestone 3"],
    relatedTopics: ["u7-t8", "u4-t7", "u7-t6", "u7-t7"],
    aim: "Assemble all MiniBank modules into one industry-ready layered application: BankService wires Repository<Account>, Validator, and exceptions; Practical 1 menu invokes real operations with startup load/exit save; TransactionProcessor runs safe batches; JUnit 5 @Test suite verifies core rules; final runnable JAR + README.",
    requirements: [
      "Create BankService using Repository<Account>, Validator, and custom exceptions for openAccount, deposit, withdraw, transfer, statement, and listAccounts.",
      "Connect Practical 1 menu so every option calls BankService; load saved accounts on startup (P11) and save on exit.",
      "Integrate TransactionProcessor (P10) over ConcurrentHashMap store (P12) for batch transactions + add report (P11) menu option.",
      "Write JUnit 5 @Test methods: deposit increases balance, over-withdraw throws exception, concurrent deposits stay accurate.",
      "(Optional) Add @Audit annotation and reflective logger recording which service method was called.",
      "Build the final runnable JAR and complete the README."
    ],
    algorithm: [
      "<strong>Layer 1 — Model:</strong> <code>Account</code> hierarchy, <code>Customer</code>, <code>BankInfo</code>, <code>MenuOption</code>, <code>@Id</code>/<code>@Positive</code>/<code>@Audit</code>, <code>BankException</code> hierarchy.",
      "<strong>Layer 2 — Repository &amp; Persistence:</strong> <code>Repository&lt;Account&gt;</code> + <code>StatePersister</code> + <code>TransactionLog</code> + <code>ReportGenerator</code>.",
      "<strong>Layer 3 — Service:</strong> <code>BankService</code> validates inputs, enforces invariants, logs transactions, and exposes clean methods (easy to JUnit test!).",
      "<strong>Layer 4 — UI:</strong> <code>MiniBank.main()</code> loads state on start, dispatches menu choices via switch expression to <code>BankService</code>, saves on EXIT.",
      "<strong>Verify &amp; Ship:</strong> Run JUnit 5 suite, build <code>minibank.jar</code> with manifest, test <code>java -jar minibank.jar</code> across restarts!"
    ],
    files: [
      {
        name: "service/BankService.java",
        code: `// Core capstone orchestration service (wires Repository + Validation + Exceptions + Concurrency)
import java.util.*;
import java.util.concurrent.*;

public class BankService {
    private final Map<String, Long> balances = new ConcurrentHashMap<>();
    private final Map<String, String> owners = new ConcurrentHashMap<>();
    private long seq = 0;

    public synchronized String openAccount(String owner, long openingBalance) {
        if (owner == null || owner.isBlank()) throw new IllegalArgumentException("Owner required");
        if (openingBalance < 0) throw new IllegalArgumentException("Opening balance cannot be negative");
        String id = String.format("AC%04d", ++seq);
        owners.put(id, owner.trim());
        balances.put(id, openingBalance);
        return id;
    }

    public synchronized void deposit(String accNo, long amount) {
        ensureExists(accNo);
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be > 0");
        balances.put(accNo, balances.get(accNo) + amount);
    }

    public synchronized void withdraw(String accNo, long amount) {
        ensureExists(accNo);
        if (amount <= 0) throw new IllegalArgumentException("Withdraw must be > 0");
        long bal = balances.get(accNo);
        if (amount > bal) throw new IllegalStateException("Insufficient funds: short by " + (amount - bal));
        balances.put(accNo, bal - amount);
    }

    public synchronized void transfer(String from, String to, long amount) {
        withdraw(from, amount);
        deposit(to, amount);
    }

    public long getBalance(String accNo) { ensureExists(accNo); return balances.get(accNo); }

    public String statement(String accNo) {
        ensureExists(accNo);
        return accNo + " | " + owners.get(accNo) + " | Rs. " + balances.get(accNo);
    }

    public List<String> listAccounts() {
        List<String> list = new ArrayList<>();
        balances.keySet().stream().sorted().forEach(id -> list.add(statement(id)));
        return list;
    }

    public List<String> searchByOwner(String query) {
        List<String> matches = new ArrayList<>();
        String q = query.toLowerCase();
        owners.forEach((id, name) -> {
            if (name.toLowerCase().contains(q)) matches.add(statement(id));
        });
        return matches;
    }

    private void ensureExists(String accNo) {
        if (!balances.containsKey(accNo)) throw new NoSuchElementException("Account not found: " + accNo);
    }
}`
      },
      {
        name: "test/BankServiceTest.java",
        code: `import org.junit.jupiter.api.Test;
import java.util.concurrent.*;
import static org.junit.jupiter.api.Assertions.*;

public class BankServiceTest {
    @Test
    void depositIncreasesBalance() {
        BankService service = new BankService();
        String id = service.openAccount("Riya", 1000);
        service.deposit(id, 500);
        assertEquals(1500, service.getBalance(id));
    }

    @Test
    void overWithdrawThrowsException() {
        BankService service = new BankService();
        String id = service.openAccount("Riya", 1000);
        assertThrows(IllegalStateException.class, () -> service.withdraw(id, 5000));
        assertEquals(1000, service.getBalance(id));
    }

    @Test
    void concurrentDepositsKeepExactBalance() throws InterruptedException {
        BankService service = new BankService();
        String id = service.openAccount("Riya", 0);
        ExecutorService pool = Executors.newFixedThreadPool(4);
        for (int i = 0; i < 1000; i++) {
            pool.execute(() -> service.deposit(id, 10));
        }
        pool.shutdown();
        assertTrue(pool.awaitTermination(5, TimeUnit.SECONDS));
        assertEquals(10_000, service.getBalance(id));
    }
}`
      },
      {
        name: "README-Build-Run.txt",
        code: `# Compile MiniBank (JDK 17+)
javac -d out src/model/*.java src/model/annotation/*.java src/exception/*.java src/util/*.java src/service/*.java

# Package runnable JAR
jar cfm minibank.jar MANIFEST.MF -C out .

# Run MiniBank
java -jar minibank.jar

# Run JUnit 5 Tests (with junit-platform-console-standalone.jar)
java -jar junit-platform-console-standalone.jar --class-path out --scan-class-path`
      }
    ],
    sampleInput: `Menu: OPEN_ACCOUNT -> DEPOSIT -> WITHDRAW -> TRANSFER -> STATEMENT -> REPORT -> EXIT; JUnit 5 runner`,
    expectedOutput: `✔ depositIncreasesBalance()              [PASS]
✔ overWithdrawThrowsException()          [PASS]
✔ concurrentDepositsKeepExactBalance()   [PASS]
3 tests successful, 0 failed

$ java -jar minibank.jar
(Menu loads saved data on start, executes real BankService operations, saves on exit!)`,
    walkthrough: [
      { title: "Layered Separation", text: "MiniBank UI never manipulates maps or files directly — every rule goes through BankService, keeping code testable & clean." },
      { title: "Testable Design", text: "Because BankService accepts parameters instead of reading Scanner, JUnit 5 can test every edge case automatically in milliseconds!" },
      { title: "Concurrent + Persistent", text: "Combines ConcurrentHashMap + ExecutorService (P10/P12) with StatePersister/TransactionLog (P11)." }
    ],
    commonMistakes: [
      { title: "Mixing Scanner input inside BankService", fix: "Makes automated JUnit testing painful! Keep all Scanner I/O in MiniBank UI layer." },
      { title: "Forgetting to save state on EXIT", fix: "Always persist inside the EXIT handler (and optionally after major mutations)." }
    ],
    viva: [
      { q: "What is a layered architecture (model, service, user interface), and why is it useful?", a: "It separates entities (<strong>model</strong>), business rules (<strong>service</strong>), data storage (<strong>repository</strong>), and user I/O (<strong>UI</strong>). Each layer can be modified, reused, or unit-tested independently." },
      { q: "How do you assert in JUnit that a method throws an expected exception?", a: "Use <code>assertThrows(ExpectedException.class, () -&gt; service.withdraw(id, 5000));</code> from <code>org.junit.jupiter.api.Assertions</code>." },
      { q: "What does packaging the application as a runnable JAR provide?", a: "Bundles every package's <code>.class</code> files and manifest entry point into ONE portable file runnable anywhere via <code>java -jar minibank.jar</code>." },
      { q: "How could you add an @Audit annotation logger cleanly?", a: "Define <code>@Target(METHOD) @Retention(RUNTIME) @interface Audit {}</code> and invoke annotated service methods via a reflective helper/proxy that logs timestamp + method name." }
    ],
    partA: [
      {
        title: "1. Tiny Layered App + JUnit @Test Practice",
        level: "Lab",
        requirements: ["Build model + service (ArrayList) + menu main; write 2–3 JUnit @Test methods checking add increases count and invalid action throws."],
        expectedOutput: "All JUnit tests pass green.",
        code: `import java.util.*;
class Task { final String title; Task(String t) { title = t; } }
class TaskService {
    private final List<Task> tasks = new ArrayList<>();
    void add(String title) {
        if (title == null || title.isBlank()) throw new IllegalArgumentException("Empty title");
        tasks.add(new Task(title));
    }
    int count() { return tasks.size(); }
}
// JUnit 5 tests:
// @Test void addIncreasesCount() { var s = new TaskService(); s.add("Lab 14"); assertEquals(1, s.count()); }
// @Test void blankThrows() { var s = new TaskService(); assertThrows(IllegalArgumentException.class, () -> s.add(" ")); }`
      },
      {
        title: "2. Packaged App + Round-Trip Persistence Test",
        level: "Advanced — Home",
        requirements: ["Organize into packages, build runnable JAR, and add a JUnit test confirming save + reload leaves data unchanged."],
        expectedOutput: "Loaded records match saved records; JAR executes cleanly.",
        code: `// @Test void saveAndReloadPreservesData(@TempDir Path dir) throws Exception {
//     Path file = dir.resolve("accounts.dat");
//     StatePersister.save(sample, file);
//     assertArrayEquals(sample, StatePersister.load(file));
// }`
      }
    ],
    supplementary: [
      "Add a \"search account by owner name\" option.",
      "Add a test that saves and loads state and checks the data is unchanged."
    ],
    dataset: "accounts.dat saved by Practical 11 loads at startup; user drives menu; test data inside JUnit tests.",
    applications: "Everyday professional software assembly, testing, and delivery.",
    learningOutcome: "The student can integrate all modules into one tested, packaged, concurrent application — industry-ready. (CO1–CO6)",
    postLab: "Commit and tag lab-14 (final). Verify tests pass, JAR runs, README is complete, and data persists across restarts. Prepare for Milestone 3 final demo & viva.",
    rubrics: "Part A – 20%. Part B (80%): BankService, menu wiring & persistence – 35%; concurrent batch over thread-safe store – 15%; passing JUnit tests – 25%; runnable JAR, README, demo & viva – 25%."
  }
);
