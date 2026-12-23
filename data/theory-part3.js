/* =====================================================================
   Theory Content — Part 3: Units 6 & 7
   Strictly populated from attached CHARUSAT CSPIT CE Dept OOPs notes:
   - javamultithreading/MultiThreading.pdf & Exercise.txt
   - Collection _ Framework.pdf
   - javacollectionandgenericstudymaterial/Chapter5_Collection_Generics.pdf
   - Eclipse Programs: FileHandlingExample, FileNioExample
   - + ExecutorService, Serialization/NIO, JUnit 5 & JAR (CEUE203 P9–P14)
   ===================================================================== */
window.OOP_DATA = window.OOP_DATA || {};
window.OOP_DATA.theoryUnits = window.OOP_DATA.theoryUnits || [];

window.OOP_DATA.theoryUnits.push(
  /* ===================================================================
     UNIT 6: Multithreading & Concurrency
     =================================================================== */
  {
    id: "u6",
    number: 6,
    title: "Multithreading & Concurrency",
    shortTitle: "Multithreading",
    sourceFiles: [
      "MultiThreading.pdf",
      "javamultithreading/Exercise.txt",
      "CEUE203 Practicals 9 & 10"
    ],
    summary:
      "Threads & multitasking, Thread vs Runnable, lifecycle & methods, race conditions & synchronization, deadlock & lock ordering, wait/notify producer-consumer, ExecutorService & exam traps.",
    topics: [
      {
        id: "u6-t1",
        title: "Thread Basics, Multitasking & User vs Daemon Threads",
        tags: ["Thread", "Multitasking", "User Thread", "Daemon Thread"],
        relatedPracticals: [9],
        sourceRef: "MultiThreading.pdf (pp. 2–8)",
        explanation: [
          "As quoted in your lecture PDF (Khalid Mughal): <em>&ldquo;A thread is an independent sequential path of execution within a program.&rdquo;</em>",
          "<strong>Multitasking</strong> comes in two forms: <strong>Process-based</strong> (separate OS programs like Chrome + VS Code, each with its own memory space) and <strong>Thread-based</strong> (multiple tasks inside ONE Java program sharing the same Heap address space — cheaper context switching and faster communication!).",
          "Java has two thread types: <strong>User Threads</strong> (JVM waits for ALL user threads to finish before exiting — e.g., <code>main</code>, worker threads) and <strong>Daemon Threads</strong> (background service threads like <strong>Garbage Collector</strong> and spell-checker — JVM exits immediately once only daemon threads remain!)."
        ],
        keyPoints: [
          "Call <code>t.setDaemon(true)</code> <strong>before</strong> calling <code>t.start()</code>, or JVM throws <code>IllegalThreadStateException</code>.",
          "A Java program terminates when the last <em>user</em> thread finishes (even if daemon threads are still running)."
        ],
        analogy: {
          title: "Real-World Analogy — Restaurant Kitchen",
          text: "Separate restaurants on a street are <strong>processes</strong> (separate kitchens). Multiple chefs working together in ONE kitchen sharing the same fridge (Heap) are <strong>threads</strong> — fast teamwork, though two chefs grabbing the same pan need coordination (synchronization)! The dish-washer running silently until closing time is a <strong>daemon thread</strong>."
        },
        code: {
          filename: "DaemonThreadDemo.java",
          source: `public class DaemonThreadDemo {
    public static void main(String[] args) {
        Thread bg = new Thread(() -> {
            System.out.println("Daemon running? " + Thread.currentThread().isDaemon());
        }, "AutoSaver");
        bg.setDaemon(true); // MUST be set before start()!
        bg.start();
        System.out.println("Main (user) thread ends.");
    }
}`,
          output: `Main (user) thread ends.
Daemon running? true   // (May not even print if JVM exits first!)`
        },
        tables: [
          {
            caption: "Process-Based vs Thread-Based Multitasking (MultiThreading.pdf p. 7)",
            headers: ["Aspect", "Process-Based", "Thread-Based"],
            rows: [
              ["Address space", "Separate memory per process", "Shared Heap address space"],
              ["Context switching", "Heavy / expensive", "Lightweight / fast"],
              ["Inter-task communication", "Slow (IPC required)", "Fast (shared objects)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Classic <code>MultiThreading.pdf</code> p. 51–53 MCQ: a daemon thread's output is <strong>NOT guaranteed</strong> to finish printing before the JVM exits; a user thread's output IS guaranteed!"
          ],
          questions: [
            {
              type: "Short",
              q: "Differentiate between User thread and Daemon thread with examples.",
              a: "<strong>User threads</strong> perform primary application work and keep the JVM alive until they complete (e.g., <code>main</code>). <strong>Daemon threads</strong> run low-priority background services (e.g., Garbage Collector); the JVM terminates automatically when all user threads end."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "When does a Java application terminate?",
            options: [
              "Immediately when main() finishes even if user threads still run",
              "When the last user (non-daemon) thread finishes",
              "Only when all daemon threads finish",
              "When System.gc() completes"
            ],
            answer: 1,
            explanation: "Exact MCQ from MultiThreading.pdf p. 35–36: JVM terminates when the last user thread finishes."
          },
          {
            type: "MCQ",
            q: "Which is a classic example of a Daemon thread in Java?",
            options: ["main thread", "Garbage Collector", "AccountWorker", "Swing Event Dispatch"],
            answer: 1,
            explanation: "Garbage Collector runs in the background as a daemon thread."
          }
        ]
      },
      {
        id: "u6-t2",
        title: "Creating Threads: extends Thread vs implements Runnable",
        tags: ["Thread", "Runnable", "start vs run"],
        relatedPracticals: [9],
        sourceRef: "MultiThreading.pdf (pp. 9–12, 31–50)",
        explanation: [
          "Java offers 2 ways to define thread work: (1) <strong><code>extends Thread</code></strong> and override <code>run()</code>, or (2) <strong><code>implements Runnable</code></strong> and pass it to <code>new Thread(runnable).start()</code>.",
          "<strong>Why <code>implements Runnable</code> is preferred (Slide p. 12):</strong> Java allows only single class inheritance. Extending <code>Thread</code> burns your one inheritance slot! Implementing <code>Runnable</code> keeps your class free to extend another class and cleanly separates the <em>task</em> from the <em>thread runner</em> (also works directly with lambdas and <code>ExecutorService</code>!).",
          "<strong>THE #1 Exam Trap — <code>start()</code> vs <code>run()</code>:</strong> Calling <code>t.start()</code> spawns a brand-new call stack and executes <code>run()</code> asynchronously on the new thread. Calling <code>t.run()</code> directly executes it like an ordinary synchronous method on the <em>current</em> thread — NO new thread is started! And calling <code>start()</code> <strong>twice</strong> on the same Thread object throws <strong><code>IllegalThreadStateException</code></strong>!"
        ],
        keyPoints: [
          "<code>Thread</code> itself implements <code>Runnable</code> (and is NOT abstract!).",
          "Creating <code>new MyThread()</code> without calling <code>start()</code> produces zero output!"
        ],
        analogy: {
          title: "Real-World Analogy — Recipe Card vs Chef",
          text: "A <code>Runnable</code> is a <strong>recipe card</strong> (the task). A <code>Thread</code> is a <strong>chef</strong> (the worker). Calling <code>start()</code> hires a new chef to cook the recipe in parallel; calling <code>run()</code> directly means YOU cook it yourself while standing there!"
        },
        code: {
          filename: "ThreadCreationDemo.java",
          source: `class WorkerTask implements Runnable {
    @Override
    public void run() {
        System.out.println("Running in: " + Thread.currentThread().getName());
    }
}

public class ThreadCreationDemo {
    public static void main(String[] args) {
        Thread t1 = new Thread(new WorkerTask(), "DepositThread");
        t1.start();                  // Spawns NEW thread!
        // t1.start();               // ERROR: IllegalThreadStateException if called twice!
        t1.run();                    // Trap: runs synchronously inside 'main'!
    }
}`,
          output: `Running in: main
Running in: DepositThread   // (Order can vary across runs!)`
        },
        tables: [
          {
            caption: "extends Thread vs implements Runnable",
            headers: ["Aspect", "extends Thread", "implements Runnable"],
            rows: [
              ["Can extend another class?", "NO (single inheritance used up)", "<strong>YES</strong>"],
              ["Compatible with lambdas / pools?", "No (Runnable is functional)", "<strong>YES</strong>"],
              ["Design separation", "Couples task + thread", "Cleanly separates task from runner"],
              ["How to start", "<code>t.start()</code>", "<code>new Thread(task).start()</code>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Review Review Q4, Q5, Q6, Q8 from <code>MultiThreading.pdf</code> — <code>worker.start(); worker.run(); worker.start();</code> prints twice then throws <code>IllegalThreadStateException</code>!"
          ],
          questions: [
            {
              type: "Short",
              q: "Why is implementing Runnable generally preferred over extending Thread?",
              a: "Because Java does not support multiple class inheritance — extending <code>Thread</code> prevents your class from extending any other class. <code>Runnable</code> also separates task logic from execution, enables lambdas, and works seamlessly with thread pools."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "Exact MCQ from MultiThreading.pdf p. 48! What happens?",
            code: `Worker w = new Worker(); // run() prints |work|
w.start();
w.run();
w.start();`,
            options: [
              "Prints |work| three times cleanly",
              "Compile error",
              "Prints |work| twice, throws IllegalThreadStateException",
              "Prints nothing"
            ],
            answer: 2,
            explanation: "First start() runs a new thread; run() executes on main; calling start() a second time on the same Thread throws IllegalThreadStateException."
          },
          {
            type: "MCQ",
            q: "Which statements are TRUE about java.lang.Thread?",
            options: [
              "Thread is an abstract class",
              "Thread implements Runnable",
              "Runnable defines start()",
              "Calling run() spawns a new OS thread"
            ],
            answer: 1,
            explanation: "Thread is a concrete class implementing Runnable; Runnable only declares void run()."
          }
        ]
      },
      {
        id: "u6-t3",
        title: "Thread Life Cycle & Control Methods (sleep, join, priority)",
        tags: ["Life Cycle", "sleep()", "join()", "Priority"],
        relatedPracticals: [9],
        sourceRef: "MultiThreading.pdf (pp. 13–19, 74–75) • javamultithreading/Exercise.txt",
        explanation: [
          "A Java thread moves through clearly defined lifecycle states: <strong>NEW</strong> (created via <code>new</code>) → <strong>RUNNABLE</strong> (after <code>start()</code>; ready/running on CPU) → <strong>BLOCKED</strong> (waiting for a <code>synchronized</code> monitor lock) / <strong>WAITING</strong> (<code>wait()</code>, <code>join()</code>) / <strong>TIMED_WAITING</strong> (<code>sleep(ms)</code>) → <strong>TERMINATED</strong> (when <code>run()</code> finishes or throws).",
          "Essential control methods: <strong><code>Thread.sleep(ms)</code></strong> pauses the current thread (throws checked <code>InterruptedException</code> — does <em>NOT</em> release locks!); <strong><code>t.join()</code></strong> makes the caller wait until thread <code>t</code> finishes (also throws checked <code>InterruptedException</code>!); <strong><code>setName()</code>/<code>getName()</code></strong>; and <strong><code>setPriority()</code></strong> with <code>MIN_PRIORITY (1)</code>, <code>NORM_PRIORITY (5)</code>, <code>MAX_PRIORITY (10)</code> (OS scheduling hint only!)."
        ],
        keyPoints: [
          "Forgetting <code>try-catch</code> or <code>throws InterruptedException</code> around <code>sleep()</code> or <code>join()</code> is a <strong>compile-time error</strong> (Review Q18 in <code>MultiThreading.pdf</code> p. 74!).",
          "Remember <code>Exercise.txt</code>: spawning 5 threads that print <code>'x'</code> 10 times sleeping 300–800 ms and calling <code>join()</code> on all 5 before printing &ldquo;All done!&rdquo;."
        ],
        diagram: {
          caption: "Java Thread Life Cycle (from MultiThreading.pdf p. 14)",
          ascii: `   new Thread()         start()          OS schedules
  [    NEW    ] ───────────────► [ RUNNABLE / READY ] ◄────► [ RUNNING ]
                                          ▲                     │ │ │
                                notify()  │  sleep() / wait()   │ │ │ run() ends
                              / join done │  / lock wait        │ │ ▼
                                 [ BLOCKED / WAITING ] ◄────────┘ │ [ TERMINATED ]
                                 [  / TIMED_WAITING  ] ───────────┘`
        },
        code: {
          filename: "ThreadJoinDemo.java",
          source: `public class ThreadJoinDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            for (int i = 1; i <= 3; i++) {
                System.out.println("Worker step " + i);
                try { Thread.sleep(100); } catch (InterruptedException e) {}
            }
        }, "Loader");
        worker.setPriority(Thread.MAX_PRIORITY);
        worker.start();
        worker.join(); // main waits until Loader terminates
        System.out.println("Main resumes after " + worker.getName());
    }
}`,
          output: `Worker step 1
Worker step 2
Worker step 3
Main resumes after Loader`
        },
        tables: [
          {
            caption: "sleep() vs join() vs wait()",
            headers: ["Method", "Defined In", "Releases Lock?", "Checked Exception?"],
            rows: [
              ["<code>Thread.sleep(ms)</code>", "Thread (static)", "<strong>NO</strong>", "InterruptedException"],
              ["<code>t.join()</code>", "Thread (instance)", "Caller waits on t (does not release other locks)", "InterruptedException"],
              ["<code>obj.wait()</code>", "Object (instance)", "<strong>YES</strong> (releases obj's monitor)", "InterruptedException"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Draw the full thread life cycle diagram (p. 14) with transition arrows — almost guaranteed 7-mark question!"
          ],
          questions: [
            {
              type: "Short",
              q: "What are the three thread priority constants and their integer values?",
              a: "<code>Thread.MIN_PRIORITY = 1</code>, <code>Thread.NORM_PRIORITY = 5</code> (default), and <code>Thread.MAX_PRIORITY = 10</code>. Priority is only a scheduling hint to the OS."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Does calling Thread.sleep(500) inside a synchronized block release the object lock?",
            options: [
              "Yes, immediately",
              "No — the thread keeps holding the lock while sleeping",
              "Only if sleep > 1000 ms",
              "Only on daemon threads"
            ],
            answer: 1,
            explanation: "Exact rule from MultiThreading.pdf p. 65! Only wait() releases the monitor lock; sleep() keeps it."
          },
          {
            type: "MCQ",
            q: "What happens if t.join() is called without handling InterruptedException?",
            options: [
              "Compiles and runs fine",
              "Compile-time error (unreported InterruptedException)",
              "Runtime NullPointerException",
              "Thread is skipped"
            ],
            answer: 1,
            explanation: "Review Q18 (MultiThreading.pdf p. 74–75): join() throws checked InterruptedException and must be caught or declared."
          }
        ]
      },
      {
        id: "u6-t4",
        title: "Race Conditions & Thread Synchronization",
        tags: ["Race Condition", "synchronized", "Monitor Lock", "AtomicLong"],
        relatedPracticals: [9],
        sourceRef: "MultiThreading.pdf (pp. 20–26, 54–66) • CEUE203 Practical 9",
        explanation: [
          "When multiple threads update shared data (like the <strong>Account balance</strong> withdrawal slide p. 20, or 10 threads calling <code>deposit(1)</code> 1,000 times in Practical 9), <code>balance += amount</code> is NOT atomic! It compiles into 3 steps: <em>read → add → write</em>. Interleaved context switches cause threads to overwrite each other's updates — a <strong>race condition (dirty data)</strong>!",
          "<strong><code>synchronized</code></strong> attaches a monitor lock so <strong>only ONE thread at a time</strong> executes the critical section for that lock object: (1) <strong>Synchronized instance method</strong> (locks <code>this</code>), (2) <strong>Synchronized block</strong> <code>synchronized(lockObj)</code> (finer granularity — never lock on primitives or local objects!), (3) <strong>Static synchronized method / block</strong> <code>synchronized(Table.class)</code> (locks the <code>Class</code> object across all instances!).",
          "Modern alternative (Practical 9 supplementary): <strong><code>AtomicLong</code></strong> uses lock-free CPU CAS operations for simple numeric counters."
        ],
        keyPoints: [
          "Java locks are <strong>reentrant</strong> — a thread already holding a lock can enter another synchronized method on the same object without blocking itself.",
          "Synchronizing on a <strong>primitive</strong> fails to compile; synchronizing on a <strong>local variable</strong> is useless because every thread creates its own copy (Review Q10, p. 54!).",
          "The lock is released automatically even if an uncaught exception leaves the block (Review Q11, p. 56–57)."
        ],
        analogy: {
          title: "Real-World Analogy — Single Fitting Room Key",
          text: "A race condition is two customers walking into the same fitting room simultaneously. The <code>synchronized</code> monitor lock is the single key hanging on the door — whoever enters locks it from the inside, finishes cleanly, and returns the key (even if they drop something and leave in a rush!)."
        },
        code: {
          filename: "SyncBalanceDemo.java",
          source: `class SharedAccount {
    private long balance = 0;
    private final Object lock = new Object();

    public void deposit(long amt) {
        synchronized (lock) {      // Thread-safe critical section
            balance += amt;
        }
    }
    public long getBalance() { return balance; }
}

public class SyncBalanceDemo {
    public static void main(String[] args) throws InterruptedException {
        SharedAccount acc = new SharedAccount();
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) acc.deposit(1);
            });
            threads[i].start();
        }
        for (Thread t : threads) t.join();
        System.out.println("Final Balance = " + acc.getBalance()); // ALWAYS 10000!
    }
}`,
          output: `Final Balance = 10000`
        },
        tables: [
          {
            caption: "Types of Synchronization",
            headers: ["Form", "Locks On", "Scope"],
            rows: [
              ["<code>synchronized void m()</code>", "<code>this</code> (instance)", "Mutual exclusion per object"],
              ["<code>synchronized(lockObj) {}</code>", "Specific object monitor", "Minimal critical section (best!)"],
              ["<code>static synchronized void m()</code> / <code>synchronized(Cls.class)</code>", "<code>Class&lt;?&gt;</code> object", "Mutual exclusion across ALL instances"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct Practical 9 viva Qs: <em>What is a race condition? Why does balance come out &lt; 10000 without synchronized?</em>"
          ],
          questions: [
            {
              type: "Short",
              q: "Why shouldn't you synchronize on a local object created inside a method?",
              a: "Because each thread entering the method creates its <strong>own separate local object</strong> on the heap, so threads lock on different monitors and never achieve mutual exclusion."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "When an uncaught exception is thrown inside a synchronized block, what happens to the lock?",
            options: [
              "It remains locked forever (deadlock)",
              "JVM automatically releases the lock as control exits the block",
              "Only main() can unlock it",
              "Throws LockLeakException"
            ],
            answer: 1,
            explanation: "MultiThreading.pdf p. 57: Java always releases monitor locks on both normal and abrupt (exception) exit."
          },
          {
            type: "MCQ",
            q: "Which of these is a valid synchronization target inside an instance method?",
            options: ["int count", "this (or a shared final Object field)", "new Object() created locally", "null"],
            answer: 1,
            explanation: "Cannot lock primitives, local objects don't coordinate threads, and locking null throws NullPointerException."
          }
        ]
      },
      {
        id: "u6-t5",
        title: "Deadlock & Consistent Lock Ordering",
        tags: ["Deadlock", "Lock Ordering", "Nested Locks"],
        relatedPracticals: [10],
        sourceRef: "MultiThreading.pdf (pp. 27–28) • CEUE203 Practical 10",
        explanation: [
          "A <strong>deadlock</strong> occurs when Thread 1 holds Lock A and waits forever for Lock B, while Thread 2 holds Lock B and waits forever for Lock A! Both remain stuck permanently in the <code>BLOCKED</code> state.",
          "In <strong>Practical 10 (MiniBank)</strong>, transferring <code>A → B</code> on one thread while another transfers <code>B → A</code> causes classic deadlock if each locks <code>from</code> then <code>to</code>.",
          "<strong>The Clean Fix — Consistent Lock Ordering:</strong> Always acquire multiple locks in ONE global order — e.g., compare <code>accountNumber</code> lexicographically (or <code>System.identityHashCode</code>) and ALWAYS lock the smaller account FIRST, then the larger! Circular wait becomes mathematically impossible."
        ],
        keyPoints: [
          "Deadlock requires 4 conditions (Coffman): Mutual Exclusion, Hold &amp; Wait, No Preemption, <strong>Circular Wait</strong>. Lock ordering breaks Circular Wait!"
        ],
        analogy: {
          title: "Real-World Analogy — Narrow One-Lane Bridge",
          text: "Two cars enter a narrow bridge from opposite sides and both refuse to back up — <strong>deadlock</strong>! Fix: &ldquo;Always yield to the lower-numbered lane / enter in sorted order&rdquo; — one car completes cleanly, then the second crosses."
        },
        code: {
          filename: "DeadlockFixDemo.java",
          source: `class BankAcc {
    final String id;
    long balance;
    BankAcc(String id, long balance) { this.id = id; this.balance = balance; }
}

public class DeadlockFixDemo {
    static void safeTransfer(BankAcc from, BankAcc to, long amt) {
        // Consistent lock ordering: smaller id FIRST prevents circular wait!
        BankAcc first  = from.id.compareTo(to.id) < 0 ? from : to;
        BankAcc second = (first == from) ? to : from;

        synchronized (first) {
            synchronized (second) {
                if (from.balance >= amt) {
                    from.balance -= amt;
                    to.balance += amt;
                }
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        BankAcc a = new BankAcc("AC0001", 1000);
        BankAcc b = new BankAcc("AC0002", 1000);
        Thread t1 = new Thread(() -> safeTransfer(a, b, 200));
        Thread t2 = new Thread(() -> safeTransfer(b, a, 300));
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println("A=" + a.balance + ", B=" + b.balance);
    }
}`,
          output: `A=1100, B=900`
        },
        tables: [
          {
            caption: "Deadlock vs Fixed Lock Ordering",
            headers: ["Scenario", "Thread 1 Locks", "Thread 2 Locks", "Result"],
            rows: [
              ["Opposite order", "A → B", "B → A", "<strong>Hangs forever (Deadlock)</strong>"],
              ["Sorted order", "AC0001 → AC0002", "AC0001 → AC0002", "<strong>Finishes safely every run</strong>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Write the classic opposite-lock deadlock snippet (<code>MultiThreading.pdf</code> p. 28) AND explain the consistent lock-order fix!"
          ],
          questions: [
            {
              type: "Short",
              q: "How does consistent lock ordering prevent deadlock?",
              a: "By ensuring every thread acquires shared locks in the exact same global sequence (e.g., lower <code>accountNumber</code> first), it eliminates the <strong>circular wait</strong> condition required for deadlock."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Thread 1 locks (res1 then res2) and Thread 2 locks (res2 then res1). What risk occurs?",
            options: ["Type erasure", "Deadlock", "NegativeArraySizeException", "No risk"],
            answer: 1,
            explanation: "Opposite acquisition order creates circular wait — classic deadlock."
          },
          {
            type: "MCQ",
            q: "Which deadlock condition does consistent lock ordering break?",
            options: ["Mutual exclusion", "Circular wait", "Memory allocation", "Thread priority"],
            answer: 1,
            explanation: "If all threads lock in ascending order, a cycle of threads waiting on each other cannot form."
          }
        ]
      },
      {
        id: "u6-t6",
        title: "Inter-Thread Communication: wait(), notify() & notifyAll()",
        tags: ["wait()", "notify()", "notifyAll()", "Producer-Consumer"],
        relatedPracticals: [10],
        sourceRef: "MultiThreading.pdf (pp. 29, 67–70, 78–79) • CEUE203 Practical 10",
        explanation: [
          "Sometimes a thread holds a lock but can't proceed yet (e.g., consumer sees an empty buffer, or producer sees a full buffer). <strong>Inter-thread communication</strong> uses three methods defined on <strong><code>java.lang.Object</code></strong> (NOT <code>Thread</code>!): <strong><code>wait()</code></strong>, <strong><code>notify()</code></strong>, and <strong><code>notifyAll()</code></strong>.",
          "Calling <code>obj.wait()</code> puts the current thread into <code>WAITING</code> and <strong>RELEASES <code>obj</code>'s lock</strong> so another thread can enter! Calling <code>obj.notify()</code> wakes one waiting thread on <code>obj</code> (note: the notifying thread keeps the lock until it exits its synchronized block!).",
          "<strong>Rule (Review Q15–16):</strong> You MUST own the monitor lock on the target object (<code>synchronized(obj)</code>) before calling <code>obj.wait()</code>/<code>notify()</code>/<code>notifyAll()</code> — otherwise JVM throws <strong><code>IllegalMonitorStateException</code></strong>! Always wrap <code>wait()</code> in a <strong><code>while</code></strong> loop (not <code>if</code>) to guard against spurious wakeups."
        ],
        keyPoints: [
          "<code>wait()</code>, <code>notify()</code>, <code>notifyAll()</code> live in <strong><code>Object</code></strong> because every object has an intrinsic monitor lock.",
          "<code>notifyAll()</code> wakes all threads waiting on <em>that specific object</em> — not threads across the whole JVM."
        ],
        analogy: {
          title: "Real-World Analogy — Kitchen Counter Bell",
          text: "The chef (producer) puts a plate on the counter (buffer) and rings the bell (<code>notify()</code>). If the counter is full, the chef pauses and steps away (<code>wait()</code> releases the lock!). When the waiter (consumer) picks up a plate, they ring the bell back!"
        },
        code: {
          filename: "ProducerConsumerDemo.java",
          source: `class Storage {
    private int value;
    private boolean hasValue = false;

    public synchronized void put(int v) throws InterruptedException {
        while (hasValue) wait(); // Buffer full -> release lock & wait
        value = v;
        hasValue = true;
        System.out.println("Produced: " + v);
        notify();
    }

    public synchronized int take() throws InterruptedException {
        while (!hasValue) wait(); // Buffer empty -> release lock & wait
        hasValue = false;
        System.out.println("Consumed: " + value);
        notify();
        return value;
    }
}

public class ProducerConsumerDemo {
    public static void main(String[] args) throws InterruptedException {
        Storage s = new Storage();
        Thread p = new Thread(() -> {
            try { for (int i = 0; i < 3; i++) s.put(i); } catch (InterruptedException e) {}
        });
        Thread c = new Thread(() -> {
            try { for (int i = 0; i < 3; i++) s.take(); } catch (InterruptedException e) {}
        });
        p.start(); c.start(); p.join(); c.join();
    }
}`,
          output: `Produced: 0
Consumed: 0
Produced: 1
Consumed: 1
Produced: 2
Consumed: 2`
        },
        tables: [
          {
            caption: "Inter-Thread Communication Methods (java.lang.Object)",
            headers: ["Method", "Behavior", "Releases Lock Immediately?"],
            rows: [
              ["<code>wait()</code>", "Suspends current thread until notified/interrupted", "<strong>YES</strong>"],
              ["<code>notify()</code>", "Wakes one thread waiting on this object's monitor", "NO (releases when exiting synchronized block)"],
              ["<code>notifyAll()</code>", "Wakes ALL threads waiting on this object's monitor", "NO (releases when exiting synchronized block)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct answer to <code>MultiThreading.pdf</code> p. 78–79 exercise (<code>Storage</code> + <code>Counter</code> + <code>Printer</code> printing each number exactly once)!"
          ],
          questions: [
            {
              type: "Short",
              q: "Why are wait(), notify(), and notifyAll() defined in Object instead of Thread?",
              a: "Because every Java object owns a monitor lock that threads synchronize on; threads wait on shared <em>objects/resources</em>, not on other threads."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Calling t.wait(1000) without holding a synchronized lock on t throws (MultiThreading.pdf p. 67):",
            options: [
              "NullPointerException",
              "IllegalMonitorStateException",
              "InterruptedException",
              "Compile-time error"
            ],
            answer: 1,
            explanation: "A thread MUST own the monitor lock on the exact object on which wait()/notify() is invoked."
          },
          {
            type: "MCQ",
            q: "Which class defines wait(), notify(), and notifyAll()?",
            options: ["java.lang.Thread", "java.lang.Runnable", "java.lang.Object", "java.lang.System"],
            answer: 2,
            explanation: "All three are final methods on java.lang.Object."
          }
        ]
      },
      {
        id: "u6-t7",
        title: "Thread Pools & ExecutorService",
        tags: ["ExecutorService", "Thread Pool", "shutdown", "awaitTermination"],
        relatedPracticals: [10, 14],
        sourceRef: "CEUE203 Practical 10 (TransactionProcessor)",
        explanation: [
          "Creating a brand-new OS thread for every single user request is slow and can exhaust memory under heavy load. A <strong>Thread Pool</strong> (<code>java.util.concurrent.ExecutorService</code>) maintains a small, fixed team of reusable worker threads that pull submitted <code>Runnable</code> tasks from a queue!",
          "In <strong>Practical 10 (<code>TransactionProcessor</code>)</strong>, you create <code>Executors.newFixedThreadPool(4)</code>, submit tasks with <code>execute(task)</code> (or <code>submit()</code>), and cleanly stop via <code>shutdown()</code> (stops accepting new tasks) followed by <code>awaitTermination(...)</code> (waits for queued tasks to finish)."
        ],
        keyPoints: [
          "Always call <code>executor.shutdown()</code>! Otherwise pool worker threads stay alive (non-daemon) and the JVM never exits!",
          "<code>newFixedThreadPool(3)</code> running 10 tasks reuses the exact same 3 thread names (<code>pool-1-thread-1..3</code>)."
        ],
        analogy: {
          title: "Real-World Analogy — Bank Teller Counters",
          text: "Spawning a new thread per customer is hiring and firing a brand-new teller for every single deposit! A thread pool keeps <strong>4 permanent tellers</strong> at desks serving a shared customer queue — dramatically faster and safer!"
        },
        code: {
          filename: "ThreadPoolDemo.java",
          source: `import java.util.concurrent.*;

public class ThreadPoolDemo {
    public static void main(String[] args) throws InterruptedException {
        ExecutorService pool = Executors.newFixedThreadPool(3);
        for (int i = 1; i <= 6; i++) {
            final int id = i;
            pool.execute(() ->
                System.out.println("Task " + id + " on " + Thread.currentThread().getName())
            );
        }
        pool.shutdown();
        pool.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("All tasks finished.");
    }
}`,
          output: `Task 1 on pool-1-thread-1
Task 2 on pool-1-thread-2
Task 3 on pool-1-thread-3
Task 4 on pool-1-thread-1
Task 5 on pool-1-thread-2
Task 6 on pool-1-thread-3
All tasks finished.`
        },
        tables: [
          {
            caption: "Thread-Per-Task vs ExecutorService Thread Pool",
            headers: ["Aspect", "new Thread().start()", "ExecutorService Pool"],
            rows: [
              ["Overhead", "Allocates &amp; destroys OS thread every time", "Reuses fixed pool of threads"],
              ["Scalability", "Thousands of threads crash memory", "Bounded queue prevents overload"],
              ["Lifecycle management", "Manual join() per thread", "Built-in shutdown() &amp; awaitTermination()"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct Practical 10 Viva Q1: <em>Why is a thread pool better than creating a new thread per task?</em>"
          ],
          questions: [
            {
              type: "Short",
              q: "What happens if you forget to call pool.shutdown()?",
              a: "Because pool workers are non-daemon threads waiting for new tasks, the JVM will stay running indefinitely and never exit even after <code>main()</code> finishes."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which call cleanly stops accepting new tasks while letting already submitted tasks finish?",
            options: ["pool.kill()", "pool.shutdown()", "pool.terminate()", "pool.exit()"],
            answer: 1,
            explanation: "shutdown() closes the pool to new submissions and allows queued tasks to finish gracefully."
          },
          {
            type: "MCQ",
            q: "If 10 tasks are submitted to Executors.newFixedThreadPool(3), how many worker threads are created at most?",
            options: ["10", "3", "13", "1"],
            answer: 1,
            explanation: "The fixed pool reuses at most 3 worker threads across all 10 tasks."
          }
        ]
      }
    ]
  },

  /* ===================================================================
     UNIT 7: Generics, Collection Framework, File I/O, NIO & Testing
     =================================================================== */
  {
    id: "u7",
    number: 7,
    title: "Generics, Collections, File I/O & Testing",
    shortTitle: "Generics, Collections & I/O",
    sourceFiles: [
      "Collection _ Framework.pdf",
      "Chapter5_Collection_Generics.pdf",
      "Eclipse FileHandling / FileNio",
      "CEUE203 Practicals 11–14"
    ],
    summary:
      "Generics & type erasure, bounded types & wildcards, Collection hierarchy & iterators, List/Set/Queue/Map, Comparable vs Comparator, Serialization & NIO, layered architecture, JUnit 5 & JARs.",
    topics: [
      {
        id: "u7-t1",
        title: "Generics: Type Safety, Generic Classes/Methods & Type Erasure",
        tags: ["Generics", "Type Erasure", "@SafeVarargs", "Box<T>"],
        relatedPracticals: [13],
        sourceRef: "Chapter5_Collection_Generics.pdf (pp. 1–10) • CEUE203 Practical 13",
        explanation: [
          "Before Generics, containers held raw <code>Object</code> references — forcing ugly manual casts and letting bugs sneak past the compiler until crashing with <strong><code>ClassCastException</code></strong> at runtime!",
          "<strong>Generics</strong> parameterize classes, interfaces, and methods with type variables (<code>T</code> = Type, <code>E</code> = Element, <code>K</code> = Key, <code>V</code> = Value, <code>N</code> = Number). Just like C++ templates in syntax, Java validates types at <strong>compile time</strong> — zero casts, full type safety (e.g., <code>Repository&lt;Account&gt;</code> &amp; <code>OrderedPair&lt;K, V&gt;</code>!).",
          "<strong>Type Erasure:</strong> Unlike C++ templates (which generate separate compiled copies per type), Java removes generic type arguments during compilation and replaces <code>T</code> with <code>Object</code> (or its upper bound like <code>Number</code>), inserting hidden safe casts so bytecode stays backward-compatible!"
        ],
        keyPoints: [
          "Generics accept ONLY reference types — use wrapper classes (<code>Integer</code>, <code>Double</code>), never primitives (<code>Box&lt;int&gt;</code> is illegal!).",
          "Because of type erasure, you cannot do <code>new T()</code> or <code>new T[10]</code> directly."
        ],
        analogy: {
          title: "Real-World Analogy — Labelled Storage Boxes",
          text: "A raw <code>Object</code> list is an unlabelled moving box: someone might accidentally drop a banana into a box of cables, and you only notice when you plug it in (runtime crash!). A generic <code>Box&lt;Account&gt;</code> has a permanent compiler-enforced label — wrong items are stopped at the door!"
        },
        code: {
          filename: "GenericPairDemo.java",
          source: `class MyBox<T> {
    private T value;
    public void set(T value) { this.value = value; }
    public T get() { return value; }
}

public class GenericPairDemo {
    public static <E> E firstOf(E[] arr) { // Generic method
        return arr.length > 0 ? arr[0] : null;
    }

    public static void main(String[] args) {
        MyBox<Integer> b = new MyBox<>();
        b.set(42);
        // b.set("hello"); // Compile-time error! Type-safe!
        int x = b.get();   // No cast needed!

        String[] names = {"Riya", "Aarav"};
        System.out.println("Box=" + x + ", First=" + firstOf(names));
    }
}`,
          output: `Box=42, First=Riya`
        },
        tables: [
          {
            caption: "Standard Generic Type Parameter Names (Chapter5 PDF p. 5)",
            headers: ["Letter", "Convention Meaning"],
            rows: [
              ["<code>E</code>", "Element (Collections)"],
              ["<code>K</code>", "Key (Maps)"],
              ["<code>V</code>", "Value (Maps)"],
              ["<code>N</code>", "Number (Bounded numeric helpers)"],
              ["<code>T</code>", "Type (General class/method parameter)"],
              ["<code>S, U, V</code>", "2nd, 3rd, 4th types"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "All 3 Practical 13 Viva Qs: <em>What problem do generics solve vs Object? What is type erasure? Bounded type parameters?</em>"
          ],
          questions: [
            {
              type: "Short",
              q: "What is Type Erasure in Java Generics?",
              a: "At compile time, <code>javac</code> verifies generic type safety and then <strong>erases</strong> type parameters (replacing <code>T</code> with <code>Object</code> or its upper bound) while inserting necessary casts. Thus only one <code>.class</code> file exists at runtime."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which declaration is INVALID in Java?",
            options: [
              "ArrayList<Integer> list = new ArrayList<>();",
              "ArrayList<int> list = new ArrayList<>();",
              "Pair<String, Double> p = new OrderedPair<>(\"PI\", 3.14);",
              "MyBox<Account> b = new MyBox<>();"
            ],
            answer: 1,
            explanation: "Generic type arguments must be reference types; primitives require wrapper classes like Integer."
          },
          {
            type: "MCQ",
            q: "When are Java generic type checks enforced?",
            options: [
              "At compile time (then erased)",
              "Only at runtime by GC",
              "Inside the OS kernel",
              "Never"
            ],
            answer: 0,
            explanation: "Generics catch type mismatches at compile time and undergo type erasure for bytecode generation."
          }
        ]
      },
      {
        id: "u7-t2",
        title: "Bounded Type Parameters & Wildcards (?, extends, super)",
        tags: ["Bounded Type", "Wildcard", "? extends", "? super"],
        relatedPracticals: [13],
        sourceRef: "Chapter5_Collection_Generics.pdf (pp. 11–13) • CEUE203 Practical 13",
        explanation: [
          "Sometimes you want a generic method to work only on a restricted family — e.g., <strong><code>&lt;N extends Number&gt; double average(N[] values)</code></strong>! The upper bound <code>extends Number</code> unlocks <code>doubleValue()</code> while rejecting non-numeric types like <code>String[]</code> at compile time.",
          "<strong>Wildcards (<code>?</code>)</strong> make method parameters flexible (<code>Chapter5 PDF</code> pp. 11–13): (1) <strong>Unbounded <code>List&lt;?&gt;</code></strong> accepts any list (read as <code>Object</code>); (2) <strong>Upper-bounded <code>List&lt;? extends Number&gt;</code></strong> accepts <code>List&lt;Integer&gt;</code>, <code>List&lt;Double&gt;</code>, etc. (great for <em>reading</em> / producing); (3) <strong>Lower-bounded <code>List&lt;? super Integer&gt;</code></strong> accepts <code>List&lt;Integer&gt;</code>, <code>List&lt;Number&gt;</code>, <code>List&lt;Object&gt;</code> (great for <em>writing</em> / consuming)."
        ],
        keyPoints: [
          "Mnemonic <strong>PECS</strong>: <em>Producer Extends, Consumer Super</em>!",
          "Even though <code>Integer</code> extends <code>Number</code>, <code>List&lt;Integer&gt;</code> is <strong>NOT</strong> a subtype of <code>List&lt;Number&gt;</code> (generics are invariant) — that's why wildcards exist!"
        ],
        analogy: {
          title: "Real-World Analogy — Fruit Basket Rule",
          text: "A basket labelled <code>? extends Fruit</code> guarantees every item inside IS a Fruit — safe to take out and eat (read), but you can't toss a generic Apple in because it might secretly be a Mango-only basket!"
        },
        code: {
          filename: "BoundedAndWildcardDemo.java",
          source: `import java.util.*;

public class BoundedAndWildcardDemo {
    static <N extends Number> double average(N[] vals) {
        double sum = 0;
        for (N v : vals) sum += v.doubleValue();
        return sum / vals.length;
    }

    static double sumList(List<? extends Number> list) {
        double s = 0;
        for (Number n : list) s += n.doubleValue();
        return s;
    }

    public static void main(String[] args) {
        System.out.println("avg int    = " + average(new Integer[]{10, 20, 30}));
        System.out.println("avg double = " + average(new Double[]{1.5, 2.5}));
        System.out.println("sum list   = " + sumList(Arrays.asList(4, 5, 6, 7)));
    }
}`,
          output: `avg int    = 20.0
avg double = 2.0
sum list   = 22.0`
        },
        tables: [
          {
            caption: "3 Wildcard Forms (Chapter5 PDF pp. 11–13)",
            headers: ["Wildcard", "Accepts", "Best Use"],
            rows: [
              ["<code>List&lt;?&gt;</code>", "Any type", "Printing / size / Object-only ops"],
              ["<code>List&lt;? extends Number&gt;</code>", "Number &amp; its subclasses (Integer, Double…)", "Reading numbers out (Producer)"],
              ["<code>List&lt;? super Integer&gt;</code>", "Integer &amp; its superclasses (Number, Object)", "Adding Integers in (Consumer)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Know why <code>&lt;N extends Number&gt;</code> is required before calling <code>v.doubleValue()</code>!"
          ],
          questions: [
            {
              type: "Short",
              q: "Why does `average(new String[]{\"a\"})` fail to compile for `<N extends Number> double average(N[])`?",
              a: "<code>String</code> does not extend <code>Number</code>, so it violates the upper bound <code>N extends Number</code> at compile time."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which parameter accepts BOTH List<Integer> and List<Double> for summing?",
            options: [
              "List<Number>",
              "List<? extends Number>",
              "List<? super Integer>",
              "List<Object>"
            ],
            answer: 1,
            explanation: "Because generics are invariant, List<Number> rejects List<Integer>; List<? extends Number> accepts any Number subtype list."
          },
          {
            type: "MCQ",
            q: "Which wildcard accepts List<Integer>, List<Number>, AND List<Object>?",
            options: [
              "List<? extends Integer>",
              "List<? super Integer>",
              "List<Integer>",
              "List<? extends Number>"
            ],
            answer: 1,
            explanation: "Lower bound (? super Integer) allows Integer or any of its supertypes."
          }
        ]
      },
      {
        id: "u7-t3",
        title: "Collections Hierarchy, Iterator, ListIterator & Enumeration",
        tags: ["Collection", "Iterator", "ListIterator", "Enumeration"],
        relatedPracticals: [12],
        sourceRef: "Collection _ Framework.pdf (pp. 2–6) • Chapter5 PDF (pp. 14–30, 45–53)",
        explanation: [
          "The <strong>Collections Framework</strong> (<code>java.util</code>) provides dynamic-size containers combining (1) <strong>Interfaces</strong> (<code>Collection</code>, <code>List</code>, <code>Set</code>, <code>Queue</code>, <code>Deque</code>, and separate <code>Map</code>), (2) <strong>Implementations</strong> (<code>ArrayList</code>, <code>HashSet</code>, <code>HashMap</code>…), and (3) <strong>Polymorphic Algorithms</strong> (<code>Collections.sort</code>, etc.).",
          "<strong>Critical trap:</strong> You CANNOT remove items inside an enhanced <code>for-each</code> loop (throws <code>ConcurrentModificationException</code>!). Use an <strong><code>Iterator</code></strong> and call <code>it.remove()</code> safely.",
          "<strong>3 Cursors:</strong> <code>Enumeration</code> (JDK 1.0 legacy, forward-only, read-only on Vector/Hashtable), <code>Iterator</code> (JDK 1.2, forward-only + <code>remove()</code>, fail-fast), and <code>ListIterator</code> (bidirectional: <code>hasPrevious()</code>/<code>previous()</code>, plus <code>add()</code>/<code>set()</code> on Lists!)."
        ],
        keyPoints: [
          "<strong>Map does NOT extend <code>Collection</code>!</strong> (It stores key-value pairs, not single elements.)",
          "Bulk operations: <code>addAll()</code> (union), <code>retainAll()</code> (intersection), <code>removeAll()</code> (difference), <code>containsAll()</code>, <code>clear()</code>."
        ],
        diagram: {
          caption: "Java Collections & Map Core Hierarchy",
          ascii: `Iterable ──► Collection                 Map (separate root!)
             ├─ List (ArrayList,         ├─ HashMap
             │        LinkedList,        ├─ LinkedHashMap
             │        Vector -> Stack)   ├─ TreeMap (SortedMap)
             ├─ Set  (HashSet,           ├─ Hashtable (sync legacy)
             │        LinkedHashSet,     └─ ConcurrentHashMap
             │        TreeSet)
             └─ Queue / Deque (LinkedList, ArrayDeque)`
        },
        code: {
          filename: "IteratorsDemo.java",
          source: `import java.util.*;

public class IteratorsDemo {
    public static void main(String[] args) {
        List<String> langs = new LinkedList<>(Arrays.asList("Java", "Python", "PHP"));
        ListIterator<String> it = langs.listIterator();
        System.out.print("Forward : ");
        while (it.hasNext()) System.out.print(it.next() + " ");
        System.out.print("\nBackward: ");
        while (it.hasPrevious()) System.out.print(it.previous() + " ");
        System.out.println();

        Iterator<String> rm = langs.iterator();
        while (rm.hasNext()) {
            if (rm.next().equals("PHP")) rm.remove(); // SAFE removal!
        }
        System.out.println("After remove: " + langs);
    }
}`,
          output: `Forward : Java Python PHP 
Backward: PHP Python Java 
After remove: [Java, Python]`
        },
        tables: [
          {
            caption: "Enumeration vs Iterator vs ListIterator (Chapter5 PDF p. 53)",
            headers: ["Feature", "Enumeration", "Iterator", "ListIterator"],
            rows: [
              ["Since", "JDK 1.0 (legacy)", "JDK 1.2", "JDK 1.2"],
              ["Direction", "Forward only", "Forward only", "<strong>Forward &amp; Backward</strong>"],
              ["Modify during traversal", "Read-only", "<code>remove()</code> only", "<code>add()</code>, <code>set()</code>, <code>remove()</code>"],
              ["Fail-fast?", "No (legacy)", "YES", "YES"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Remember the exact code trap (Chapter5 p. 30): removing inside <code>for-each</code> fails; <code>it.remove()</code> succeeds!"
          ],
          questions: [
            {
              type: "Short",
              q: "Is Map a subtype of Collection interface? Why not?",
              a: "<strong>No.</strong> <code>Collection</code> stores individual elements (added via <code>add(e)</code>), whereas <code>Map</code> stores key-value pairs (via <code>put(k, v)</code>) with unique keys."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which iterator supports traversing a LinkedList backward using hasPrevious()/previous()?",
            options: ["Enumeration", "Iterator", "ListIterator", "Enhanced for-each"],
            answer: 2,
            explanation: "ListIterator extends Iterator and adds bidirectional traversal plus add/set operations."
          },
          {
            type: "MCQ",
            q: "What happens if you call list.remove(x) directly inside a for-each loop?",
            options: [
              "Removes safely",
              "Throws ConcurrentModificationException",
              "Compiles with warning and ignores it",
              "Clears the whole list"
            ],
            answer: 1,
            explanation: "Fail-fast iterators detect structural modification outside Iterator.remove() and throw ConcurrentModificationException."
          }
        ]
      },
      {
        id: "u7-t4",
        title: "List Implementations: ArrayList, Vector, LinkedList & Stack",
        tags: ["ArrayList", "Vector", "LinkedList", "Stack", "50% vs 100%"],
        relatedPracticals: [12],
        sourceRef: "Collection _ Framework.pdf (pp. 7–24) • Chapter5 PDF (pp. 37–55)",
        explanation: [
          "A <strong><code>List</code></strong> is an ordered sequence allowing <strong>duplicates</strong>, <strong>nulls</strong>, and index-based positional access (<code>get</code>, <code>set</code>, <code>add(i, e)</code>, <code>remove(i)</code>, <code>indexOf</code>, <code>subList(from, to)</code>).",
          "<strong><code>ArrayList</code> vs <code>Vector</code> (huge exam favorite!):</strong> Both wrap a resizable array (default capacity 10), but <code>ArrayList</code> is <strong>unsynchronized</strong> (faster!) and grows by <strong>+50%</strong> when full (10 → 15), whereas <code>Vector</code> is <strong>synchronized</strong> (thread-safe, slower) and <strong>doubles (+100%)</strong> (10 → 20, or custom increment). To synchronize an <code>ArrayList</code>, wrap it with <code>Collections.synchronizedList(new ArrayList&lt;&gt;())</code>!",
          "<strong><code>LinkedList</code></strong> uses a doubly linked list — fast O(1) insert/delete at ends/iterators, slower O(n) random access. <strong><code>Stack</code></strong> extends <code>Vector</code> providing LIFO <code>push()</code>, <code>pop()</code>, <code>peek()</code>, and 1-based <code>search()</code>."
        ],
        keyPoints: [
          "<code>subList(2, 4)</code> returns indices <code>2</code> (inclusive) to <code>4</code> (exclusive)!",
          "Both <code>ArrayList</code> and <code>Vector</code> return fail-fast iterators."
        ],
        analogy: {
          title: "Real-World Analogy — Cinema Row vs Train Cars",
          text: "<code>ArrayList</code> is numbered cinema seats — jumping straight to seat #42 is instant, squeezing a new chair in the middle shifts everyone down! <code>LinkedList</code> is coupled train cars — unhook or attach a car quickly, but finding car #42 means walking from the front."
        },
        code: {
          filename: "ListDemo.java",
          source: `import java.util.*;

public class ListDemo {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>(Arrays.asList("Java", "Python", "PHP", "Ruby", "React"));
        System.out.println("subList(2,4): " + list.subList(2, 4));

        Vector<String> vec = new Vector<>(2); // starts cap 2
        vec.add("A"); vec.add("B"); vec.add("C"); // doubles cap -> 4!
        System.out.println("Vector size=" + vec.size() + ", cap=" + vec.capacity());

        Stack<Integer> st = new Stack<>();
        st.push(1001); st.push(1002); st.push(1003);
        System.out.println("Pop=" + st.pop() + ", search(1001)=" + st.search(1001));
    }
}`,
          output: `subList(2,4): [PHP, Ruby]
Vector size=3, cap=4
Pop=1003, search(1001)=2`
        },
        tables: [
          {
            caption: "ArrayList vs Vector vs LinkedList (Collection PDF pp. 19–22)",
            headers: ["Feature", "ArrayList", "Vector", "LinkedList"],
            rows: [
              ["Internal DS", "Dynamic array", "Dynamic array", "Doubly linked list"],
              ["Default capacity", "10", "10", "No fixed array"],
              ["Resize growth", "<strong>+50%</strong> (10 → 15)", "<strong>+100% / double</strong> (10 → 20)", "Allocates nodes"],
              ["Thread-safe?", "NO (faster)", "YES (synchronized)", "NO"],
              ["Random access", "O(1) fast", "O(1) fast", "O(n) slow"],
              ["Cursor support", "Iterator, ListIterator", "Enumeration, Iterator, ListIterator", "Iterator, ListIterator"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Memorize <strong>ArrayList vs Vector</strong> (synchronization, 50% vs 100% growth, performance, increment size, Enumeration) — asked in practically every exam!"
          ],
          questions: [
            {
              type: "Short",
              q: "How do you make an ArrayList thread-safe?",
              a: "Use <code>List&lt;T&gt; sync = Collections.synchronizedList(new ArrayList&lt;&gt;());</code> (and wrap iterations inside <code>synchronized(sync) { ... }</code>)."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "When an ArrayList of default capacity 10 overflows, by how much does it grow?",
            options: ["Doubles to 20", "Grows by 50% to 15", "Grows by 1 to 11", "Grows to 100"],
            answer: 1,
            explanation: "ArrayList grows by 50% (10 -> 15), whereas Vector doubles (10 -> 20)."
          },
          {
            type: "MCQ",
            q: "Which Stack method removes and returns the top item?",
            options: ["peek()", "pop()", "poll()", "top()"],
            answer: 1,
            explanation: "pop() removes and returns the top; peek() views it without removing."
          }
        ]
      },
      {
        id: "u7-t5",
        title: "Set & Queue Interfaces (HashSet, LinkedHashSet, TreeSet, FIFO)",
        tags: ["Set", "HashSet", "LinkedHashSet", "TreeSet", "Queue"],
        relatedPracticals: [12],
        sourceRef: "Collection _ Framework.pdf (pp. 27–29) • Chapter5 PDF (pp. 31–36, 56–58)",
        explanation: [
          "A <strong><code>Set</code></strong> stores <strong>UNIQUE elements only</strong> (no duplicates — <code>add()</code> returns <code>false</code> if already present!). Its 3 main implementations differ in ordering:",
          "1. <strong><code>HashSet</code></strong> — hash table, fastest O(1), <em>no ordering guarantee</em>.<br>2. <strong><code>LinkedHashSet</code></strong> — hash table + linked list, preserves <em>insertion order</em> (used in Practical 12 Unique Visitors!).<br>3. <strong><code>TreeSet</code></strong> — red-black tree, keeps elements <em>sorted in ascending order</em> (slower O(log n)).",
          "<strong><code>Queue</code></strong> orders elements <strong>FIFO</strong> (First-In, First-Out) with two method families: one throws exceptions on failure (<code>add/remove/element</code>) and the safe one returns special values (<code>offer/poll/peek</code>)."
        ],
        keyPoints: [
          "Remember <code>FindDups</code> &amp; <code>FindDups2</code> from <code>Chapter5 PDF</code> pp. 33–35 — super clean idiom: <code>if (!uniques.add(word)) dups.add(word);</code>!"
        ],
        analogy: {
          title: "Real-World Analogy — Guest List vs Ticket Line",
          text: "A <code>Set</code> is a VIP guest list (typing the same name twice adds them only once!). A <code>Queue</code> is a movie ticket line — first person in line gets served first (FIFO)."
        },
        code: {
          filename: "SetAndQueueDemo.java",
          source: `import java.util.*;

public class SetAndQueueDemo {
    public static void main(String[] args) {
        String[] words = {"i", "came", "i", "saw", "i", "left"};
        Set<String> linked = new LinkedHashSet<>(Arrays.asList(words));
        Set<String> sorted = new TreeSet<>(Arrays.asList(words));
        System.out.println("Insertion order : " + linked);
        System.out.println("Sorted order    : " + sorted);

        Queue<Integer> q = new LinkedList<>();
        q.offer(10); q.offer(20); q.offer(30);
        System.out.println("Removed=" + q.poll() + ", Head=" + q.peek() + ", Q=" + q);
    }
}`,
          output: `Insertion order : [i, came, saw, left]
Sorted order    : [came, i, left, saw]
Removed=10, Head=20, Q=[20, 30]`
        },
        tables: [
          {
            caption: "Set Implementations Compared",
            headers: ["Class", "Backing Structure", "Order", "Duplicates?"],
            rows: [
              ["<code>HashSet</code>", "Hash table", "Unordered", "NO"],
              ["<code>LinkedHashSet</code>", "Hash table + doubly linked list", "Insertion order", "NO"],
              ["<code>TreeSet</code>", "Red-black tree", "Sorted (ascending)", "NO"]
            ]
          },
          {
            caption: "Queue Methods (Chapter5 PDF p. 56)",
            headers: ["Operation", "Throws Exception", "Returns Special Value (null/false)"],
            rows: [
              ["Insert", "<code>add(e)</code>", "<code>offer(e)</code>"],
              ["Remove", "<code>remove()</code>", "<code>poll()</code>"],
              ["Examine head", "<code>element()</code>", "<code>peek()</code>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Memorize <strong>HashSet vs LinkedHashSet vs TreeSet</strong> AND the 6-method <strong>Queue table</strong> (p. 56)!"
          ],
          questions: [
            {
              type: "Short",
              q: "How do HashSet, LinkedHashSet, and TreeSet differ?",
              a: "All forbid duplicates. <code>HashSet</code> (hash table) is fastest with no order; <code>LinkedHashSet</code> preserves insertion order; <code>TreeSet</code> (red-black tree) maintains elements sorted in ascending order."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which Set maintains unique elements in the exact order they were first inserted?",
            options: ["HashSet", "LinkedHashSet", "TreeSet", "PriorityQueue"],
            answer: 1,
            explanation: "LinkedHashSet keeps a linked list through its hash buckets to preserve insertion order."
          },
          {
            type: "MCQ",
            q: "Which Queue method removes and returns the head, returning null instead of throwing if empty?",
            options: ["remove()", "poll()", "peek()", "pop()"],
            answer: 1,
            explanation: "poll() removes the head and returns null if empty; remove() throws NoSuchElementException."
          }
        ]
      },
      {
        id: "u7-t6",
        title: "Map Interface, Sorting (Comparable vs Comparator) & ConcurrentHashMap",
        tags: ["Map", "HashMap", "TreeMap", "Comparable", "Comparator", "ConcurrentHashMap"],
        relatedPracticals: [12, 14],
        sourceRef: "Collection _ Framework.pdf (pp. 30–31) • Chapter5 PDF (pp. 59–64) • CEUE203 Practical 12",
        explanation: [
          "A <strong><code>Map&lt;K, V&gt;</code></strong> stores unique <strong>keys</strong> mapped to values (<code>put(k, v)</code>, <code>get(k)</code>, <code>containsKey(k)</code>, <code>keySet()</code>, <code>entrySet()</code>). Putting an existing key replaces its value! Key implementations: <code>HashMap</code> (fast, unordered, allows 1 null key), <code>LinkedHashMap</code> (insertion order), <code>TreeMap</code> (sorted by key), <code>Hashtable</code> (legacy synchronized), and <strong><code>ConcurrentHashMap</code></strong> (modern scalable thread-safe map used in MiniBank Practical 12!).",
          "<strong><code>Comparable</code> vs <code>Comparator</code>:</strong> Implement <strong><code>Comparable&lt;T&gt;</code></strong> (in <code>java.lang</code>) inside your model class to define its <strong>natural single ordering</strong> via <code>compareTo(T other)</code> (e.g., <code>Account</code> sorted by <code>accountNumber</code>). Pass a <strong><code>Comparator&lt;T&gt;</code></strong> (in <code>java.util</code>, lambda-friendly!) for <strong>custom/multiple orderings</strong> via <code>compare(a, b)</code> (e.g., sorting accounts by balance descending!)."
        ],
        keyPoints: [
          "Always iterate map entries cleanly via <code>for (Map.Entry&lt;K, V&gt; e : map.entrySet())</code>.",
          "Don't use raw <code>HashMap</code> across multiple threads — use <code>ConcurrentHashMap</code>!"
        ],
        analogy: {
          title: "Real-World Analogy — College Roll Number Directory",
          text: "A <code>HashMap&lt;String, Account&gt;</code> is instant lookup by Roll No / Account No. <code>Comparable</code> is the student's <strong>default roll-number order</strong> printed on the register. <code>Comparator</code> is an extra sorting button (e.g., sort by CGPA, sort by Name) without rewriting the Student class!"
        },
        code: {
          filename: "MapAndSortingDemo.java",
          source: `import java.util.*;

class Acc implements Comparable<Acc> {
    String id; long balance;
    Acc(String id, long balance) { this.id = id; this.balance = balance; }
    @Override public int compareTo(Acc o) { return this.id.compareTo(o.id); }
    @Override public String toString() { return id + ":" + balance; }
}

public class MapAndSortingDemo {
    public static void main(String[] args) {
        Map<String, Acc> store = new HashMap<>();
        store.put("AC0002", new Acc("AC0002", 2000));
        store.put("AC0001", new Acc("AC0001", 9000));
        store.put("AC0003", new Acc("AC0003", 5000));

        List<Acc> byBalance = new ArrayList<>(store.values());
        byBalance.sort(Comparator.comparingLong((Acc a) -> a.balance).reversed());
        System.out.println("By balance desc: " + byBalance);

        List<Acc> byId = new ArrayList<>(store.values());
        Collections.sort(byId); // Uses Comparable.compareTo()
        System.out.println("By natural id  : " + byId);
    }
}`,
          output: `By balance desc: [AC0001:9000, AC0003:5000, AC0002:2000]
By natural id  : [AC0001:9000, AC0002:2000, AC0003:5000]`
        },
        tables: [
          {
            caption: "Comparable vs Comparator (Practical 12 Viva Classic!)",
            headers: ["Feature", "Comparable<T>", "Comparator<T>"],
            rows: [
              ["Package", "<code>java.lang</code>", "<code>java.util</code>"],
              ["Method", "<code>int compareTo(T o)</code>", "<code>int compare(T a, T b)</code>"],
              ["Number of orderings", "ONE natural ordering", "Many custom orderings"],
              ["Modifies target class?", "YES (class implements it)", "NO (separate class or lambda)"]
            ]
          },
          {
            caption: "HashMap vs TreeMap vs ConcurrentHashMap",
            headers: ["Map Class", "Key Order", "Thread-Safe?", "Lookup Time"],
            rows: [
              ["<code>HashMap</code>", "Unordered", "NO", "O(1) avg"],
              ["<code>TreeMap</code>", "Sorted by key", "NO", "O(log n)"],
              ["<code>ConcurrentHashMap</code>", "Unordered", "<strong>YES (fine-grained locking)</strong>", "O(1) avg"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "All 3 Practical 12 Viva Qs: <em>List vs Set vs Map</em>, <em>HashMap vs TreeMap</em>, and <em>Comparable vs Comparator</em>!"
          ],
          questions: [
            {
              type: "Short",
              q: "When do you choose HashMap over TreeMap?",
              a: "Use <code>HashMap</code> for fastest O(1) lookup when key ordering doesn't matter. Use <code>TreeMap</code> when you need keys automatically kept in sorted order (at O(log n) cost)."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which interface defines compareTo(T other) for a class's natural ordering?",
            options: ["Comparator", "Comparable", "Sortable", "Orderable"],
            answer: 1,
            explanation: "java.lang.Comparable declares compareTo(T); java.util.Comparator declares compare(T, T)."
          },
          {
            type: "MCQ",
            q: "Which map implementation is recommended for concurrent multi-threaded access in MiniBank?",
            options: ["HashMap", "TreeMap", "LinkedHashMap", "ConcurrentHashMap"],
            answer: 3,
            explanation: "ConcurrentHashMap provides scalable thread-safety without locking the entire map on every read."
          }
        ]
      },
      {
        id: "u7-t7",
        title: "File I/O, Object Serialization & Java NIO (Path / Files)",
        tags: ["Serializable", "transient", "serialVersionUID", "NIO Path/Files"],
        relatedPracticals: [11, 14],
        sourceRef: "Eclipse FileHandlingExample & FileNioExample • CEUE203 Practical 11",
        explanation: [
          "Java provides two classic stream families in <code>java.io</code>: <strong>Byte Streams</strong> (<code>InputStream</code>/<code>OutputStream</code> — raw 8-bit binary data like images/videos/objects) and <strong>Character Streams</strong> (<code>Reader</code>/<code>Writer</code>, e.g., <code>BufferedReader</code> — 16-bit Unicode text files!).",
          "<strong>Object Serialization:</strong> Implementing marker interface <strong><code>Serializable</code></strong> lets <code>ObjectOutputStream</code> save live Java objects to disk (<code>accounts.dat</code>) and <code>ObjectInputStream</code> reload them! Always declare <strong><code>private static final long serialVersionUID = 1L;</code></strong> for version compatibility. Mark sensitive/temporary fields (like PINs or cached values) <strong><code>transient</code></strong> so they are skipped during saving (reloading as default <code>null</code> / <code>0</code>!).",
          "<strong>Java NIO (<code>java.nio.file</code>):</strong> Modern <code>Path</code> + static <code>Files</code> helpers replace legacy <code>File</code> with clean exception reporting, atomic helpers, <code>Files.write(..., CREATE, APPEND)</code>, <code>Files.newDirectoryStream(dir)</code>, and <code>Files.readAttributes(...)</code>."
        ],
        keyPoints: [
          "Always wrap streams in <strong><code>try-with-resources</code></strong> so files flush and close cleanly.",
          "Commit code, NOT generated runtime data files like <code>accounts.dat</code> or <code>.log</code>!"
        ],
        analogy: {
          title: "Real-World Analogy — Freeze-Drying Objects",
          text: "Serialization freeze-dries a live Java object into bytes so it survives closing the program (<code>accounts.dat</code>). Deserialization adds water and restores the exact object! Marking a field <code>transient</code> tells the packer: &ldquo;Don't pack this secret note!&rdquo;"
        },
        code: {
          filename: "SerializeAndNioDemo.java",
          source: `import java.io.*;
import java.nio.file.*;

class UserState implements Serializable {
    private static final long serialVersionUID = 1L;
    final String name;
    transient String tempPin; // NOT saved to disk!
    UserState(String name, String pin) { this.name = name; this.tempPin = pin; }
}

public class SerializeAndNioDemo {
    public static void main(String[] args) throws Exception {
        Path file = Path.of("state.dat");
        try (ObjectOutputStream oos = new ObjectOutputStream(Files.newOutputStream(file))) {
            oos.writeObject(new UserState("Riya", "1234"));
        }
        try (ObjectInputStream ois = new ObjectInputStream(Files.newInputStream(file))) {
            UserState loaded = (UserState) ois.readObject();
            System.out.println("name=" + loaded.name + ", tempPin=" + loaded.tempPin);
        }
        Files.deleteIfExists(file);
    }
}`,
          output: `name=Riya, tempPin=null`
        },
        tables: [
          {
            caption: "Byte Stream vs Character Stream",
            headers: ["Aspect", "Byte Stream", "Character Stream"],
            rows: [
              ["Unit", "8-bit byte", "16-bit Unicode char"],
              ["Base classes", "<code>InputStream</code> / <code>OutputStream</code>", "<code>Reader</code> / <code>Writer</code>"],
              ["Use for", "Images, audio, serialized objects", "Text files, CSV, logs (<code>BufferedReader</code>)"]
            ]
          },
          {
            caption: "Legacy java.io.File vs Modern NIO Path/Files",
            headers: ["Feature", "Legacy File", "NIO Path / Files"],
            rows: [
              ["Error feedback", "Often silent <code>false</code>", "Clear <code>IOException</code>"],
              ["Directory listing", "Loads whole array in memory", "Lazy <code>Files.newDirectoryStream()</code>"],
              ["Metadata", "Limited methods", "<code>Files.readAttributes()</code> (size, modified time)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "All 3 Practical 11 Viva Qs: <code>Serializable</code> + <code>serialVersionUID</code>, byte vs character stream, NIO <code>Path/Files</code> vs legacy <code>File</code>!"
          ],
          questions: [
            {
              type: "Short",
              q: "What happens to a transient field when an object is deserialized?",
              a: "<code>transient</code> fields are skipped during serialization. When the object is read back, they receive their type's default value (<code>null</code> for objects, <code>0</code> for numbers, <code>false</code> for boolean)."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which keyword prevents a field from being saved during object serialization?",
            options: ["volatile", "transient", "static-only", "final"],
            answer: 1,
            explanation: "transient excludes an instance field from ObjectOutputStream serialization."
          },
          {
            type: "MCQ",
            q: "Which NIO method iterates directory contents lazily inside try-with-resources?",
            options: [
              "Files.newDirectoryStream(dir)",
              "File.listAll()",
              "Path.scan()",
              "ObjectInputStream.walk()"
            ],
            answer: 0,
            explanation: "Files.newDirectoryStream returns a closeable DirectoryStream<Path> ideal for large folders."
          }
        ]
      },
      {
        id: "u7-t8",
        title: "Layered Architecture, JUnit 5 Unit Testing & Runnable JARs",
        tags: ["Layered Design", "JUnit 5", "@Test", "assertThrows", "JAR"],
        relatedPracticals: [6, 14],
        sourceRef: "CEUE203 Practical 14 (Capstone Architecture)",
        explanation: [
          "Professional Java applications (like the completed <strong>MiniBank</strong> in Practical 14) separate responsibilities into clean layers: <strong>UI Layer</strong> (<code>MiniBank</code> menu) → <strong>Service Layer</strong> (<code>BankService</code> business rules &amp; validation) → <strong>Repository Layer</strong> (<code>Repository&lt;T&gt;</code> storage) → <strong>Model Layer</strong> (<code>Account</code>, <code>Customer</code>, exceptions, annotations). Changing storage from array → HashMap → database never forces rewriting the menu!",
          "<strong>Unit Testing with JUnit 5:</strong> Mark test methods with <strong><code>@Test</code></strong> and verify behavior using <code>assertEquals(expected, actual)</code>, <code>assertTrue(...)</code>, and <strong><code>assertThrows(InsufficientFundsException.class, () -&gt; acc.withdraw(9999))</code></strong>!",
          "<strong>Runnable JAR Packaging:</strong> Bundle the entire compiled project plus a <code>MANIFEST.MF</code> pointing to <code>Main-Class: MiniBank</code> so anyone with Java runs it via one command: <code>java -jar minibank.jar</code>."
        ],
        keyPoints: [
          "Layered architecture makes each layer independently readable, replaceable, and unit-testable.",
          "<code>assertThrows</code> takes the expected exception class and a lambda executable block."
        ],
        analogy: {
          title: "Real-World Analogy — Restaurant Roles",
          text: "The waiter (<strong>UI</strong>) takes orders without cooking. The chef (<strong>Service</strong>) applies recipes and quality checks. The pantry clerk (<strong>Repository</strong>) fetches ingredients (<strong>Model</strong>). You can upgrade the pantry fridge without retraining the waiter!"
        },
        code: {
          filename: "BankServiceTest.java",
          source: `import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

// JUnit 5 test class example (Practical 14)
class BankServiceTest {
    @Test
    void depositIncreasesBalance() throws Exception {
        BankService service = new BankService();
        Account acc = service.openAccount("Riya", 1000);
        service.deposit(acc.getAccountNumber(), 500);
        assertEquals(1500, acc.getBalance());
    }

    @Test
    void overWithdrawThrowsInsufficientFunds() {
        BankService service = new BankService();
        Account acc = service.openAccount("Riya", 1000);
        assertThrows(InsufficientFundsException.class,
            () -> service.withdraw(acc.getAccountNumber(), 5000));
    }
}`,
          output: `✔ depositIncreasesBalance()               [PASS]
✔ overWithdrawThrowsInsufficientFunds()   [PASS]
2 tests found, 2 tests successful, 0 failed`
        },
        tables: [
          {
            caption: "MiniBank Layered Architecture (Practical 14)",
            headers: ["Layer", "MiniBank Classes", "Responsibility"],
            rows: [
              ["UI / Presentation", "<code>MiniBank</code>", "Menu display, reading Scanner input, printing results"],
              ["Service / Logic", "<code>BankService</code>, <code>TransactionProcessor</code>", "Business rules, validation, orchestration, concurrency"],
              ["Repository / Persistence", "<code>Repository&lt;T&gt;</code>, <code>StatePersister</code>, <code>TransactionLog</code>", "CRUD storage &amp; file save/load"],
              ["Model / Domain", "<code>Account</code> subtypes, <code>Customer</code>, <code>Command</code>, Exceptions", "Core entities, invariants &amp; annotations"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "All 3 Practical 14 Viva Qs: layered architecture, JUnit <code>assertThrows</code>, and benefits of packaging as a runnable JAR."
          ],
          questions: [
            {
              type: "Short",
              q: "How do you assert in JUnit 5 that a method throws an expected exception?",
              a: "Call <code>assertThrows(ExpectedException.class, () -&gt; methodUnderTest());</code> — the test passes only if that exception type (or subtype) is thrown."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which manifest header tells `java -jar` which class holds main()?",
            options: ["Entry-Point", "Start-Class", "Main-Class", "Boot-Class"],
            answer: 2,
            explanation: "MANIFEST.MF uses Main-Class: package.MiniBank (ending with a trailing newline!)."
          },
          {
            type: "MCQ",
            q: "In JUnit 5, which assertion passes when a lambda throws an expected exception?",
            options: ["assertCatch", "assertError", "assertThrows", "expectException"],
            answer: 2,
            explanation: "Assertions.assertThrows(Class, Executable) verifies that the code throws the expected exception."
          }
        ]
      }
    ]
  }
);
