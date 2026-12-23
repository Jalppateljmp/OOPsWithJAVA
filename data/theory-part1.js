/* =====================================================================
   Theory Content — Part 1: Units 1, 2, 3
   Strictly populated from attached CHARUSAT CSPIT CE Dept OOPs notes:
   - Introduction of Java.pdf
   - Final_Updated Mayuri prepared by Minal Java Strings.pdf
   - Object_Oriented_Thinking.pdf
   - Class + Objects.pdf
   - Class Fundamentals.pdf
   - Arrays_ String.pdf
   - + Enum, Record & Switch Expressions from CEUE203 Practical 1
   ===================================================================== */
window.OOP_DATA = window.OOP_DATA || {};
window.OOP_DATA.theoryUnits = window.OOP_DATA.theoryUnits || [];

window.OOP_DATA.theoryUnits.push(
  /* ===================================================================
     UNIT 1: Introduction to Java & OOP Thinking
     =================================================================== */
  {
    id: "u1",
    number: 1,
    title: "Introduction to Java & OOP Thinking",
    shortTitle: "Intro & OOP Thinking",
    sourceFiles: [
      "Introduction of Java.pdf",
      "Final_Updated Mayuri prepared by Minal Java Strings.pdf",
      "Object_Oriented_Thinking.pdf",
      "CEUE203 Practical 1"
    ],
    summary:
      "History, JDK/JRE/JVM architecture, bytecode, variables & memory, operators, numeric promotion, procedural vs OOP thinking, and JDK 17+ enum/record/switch expressions.",
    topics: [
      {
        id: "u1-t1",
        title: "History, Features (Buzzwords) & Java vs C++",
        tags: ["History", "Buzzwords", "J2SE/J2EE/J2ME", "Java vs C++"],
        relatedPracticals: [1],
        sourceRef: "Introduction of Java.pdf (pp. 2–8) • History & Evolution PDF (pp. 2–7)",
        explanation: [
          "Java was created by <strong>James Gosling</strong> and his team at Sun Microsystems in <strong>1995</strong>. Originally named <strong>Oak</strong> (for consumer electronics like set-top boxes), it was renamed Java and first showcased through <strong>HotJava</strong>, the first Java-enabled web browser.",
          "Your lecture notes describe Java as <strong>&ldquo;C++ -- ++&rdquo;</strong> — meaning it keeps C++'s familiar syntax and power while removing error-prone features (like explicit pointers, manual memory freeing, multiple class inheritance, and operator overloading) and adding garbage collection, built-in multithreading, and portability.",
          "Java ships in three classic modules (editions): <strong>J2SE</strong> (Java Standard Edition — core desktop/console apps, what we study in CEUE203), <strong>J2EE</strong> (Java Enterprise Edition — servers, web apps, distributed systems), and <strong>J2ME</strong> (Java Micro Edition — resource-constrained mobile/embedded devices)."
        ],
        keyPoints: [
          "<strong>Simple &amp; Powerful:</strong> Clean syntax, automatic garbage collection, no raw pointers.",
          "<strong>Object-Oriented:</strong> Everything (except primitives) lives inside classes and objects.",
          "<strong>Portable &amp; Architecture-Neutral:</strong> Bytecode runs unchanged on any CPU/OS with a JVM (Write Once, Run Anywhere).",
          "<strong>Robust &amp; Secure:</strong> Strong compile-time type checking, exception handling, sandboxed execution, no pointer arithmetic.",
          "<strong>Multithreaded &amp; Distributed:</strong> Built-in thread support and networking libraries.",
          "<strong>Interpreted + High Performance:</strong> JVM interprets bytecode while the <strong>JIT (Just-In-Time) compiler</strong> compiles hot paths to native machine code.",
          "<strong>Dynamic:</strong> Classes are loaded and linked dynamically at runtime."
        ],
        analogy: {
          title: "Real-World Analogy — Universal Travel Adapter",
          text: "Think of a C/C++ executable (.exe) like a plug wired only for one country's wall socket. Java bytecode (.class) is like a clean universal power standard — every OS brings its own adapter (JVM), so your single program plugs in anywhere."
        },
        code: {
          filename: "JavaIntroInfo.java",
          source: `public class JavaIntroInfo {
    public static void main(String[] args) {
        System.out.println("Java Version : " + System.getProperty("java.version"));
        System.out.println("OS Name      : " + System.getProperty("os.name"));
        System.out.println("JVM Name     : " + System.getProperty("java.vm.name"));
    }
}`,
          output: `Java Version : 21.0.2
OS Name      : Windows 11
JVM Name     : Java HotSpot(TM) 64-Bit Server VM`
        },
        tables: [
          {
            caption: "Java vs C++ (Core Differences)",
            headers: ["Feature", "C++", "Java"],
            rows: [
              ["Platform dependency", "Platform-dependent (.exe per OS)", "Platform-independent (bytecode .class)"],
              ["Pointers", "Explicitly supported", "No raw pointers exposed to programmer"],
              ["Memory management", "Manual (new / delete)", "Automatic Garbage Collection"],
              ["Multiple class inheritance", "Supported (can cause diamond issue)", "Not supported via classes (uses interfaces)"],
              ["Execution model", "Compiled directly to machine code", "Compiled to bytecode, then run on JVM (JIT)"],
              ["Default environment", "Platform-specific libraries", "Rich standard library (java.lang, java.util, etc.)"]
            ]
          },
          {
            caption: "3 Modules / Editions of Java",
            headers: ["Edition", "Full Name", "Primary Use"],
            rows: [
              ["J2SE / Java SE", "Standard Edition", "Core language, desktop GUIs, console apps, OOP labs"],
              ["J2EE / Jakarta EE", "Enterprise Edition", "Web servers, REST APIs, distributed enterprise apps"],
              ["J2ME / Java ME", "Micro Edition", "Embedded devices, sensors, legacy mobile systems"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Remember the original name: <strong>Oak</strong> (1991), first browser: <strong>HotJava</strong>, public release: <strong>1995</strong> by James Gosling.",
            "Expect a 4-mark or 7-mark question: <em>&ldquo;Explain Java buzzwords / features.&rdquo;</em> Write at least 7 points with 1–2 line explanations each.",
            "Highlight <strong>WORA (Write Once, Run Anywhere)</strong> when explaining Portability + Architecture-Neutral."
          ],
          questions: [
            {
              type: "Short",
              q: "Who developed Java and what was its predecessor named?",
              a: "<strong>James Gosling</strong> and his team at Sun Microsystems created Java (released 1995). Its predecessor was called <strong>Oak</strong>, originally designed for consumer electronics."
            },
            {
              type: "Long",
              q: "List and explain any seven Java buzzwords (features).",
              a: "Cover: (1) Simple (no pointers, GC), (2) Object-Oriented, (3) Platform-Independent / Portable (bytecode), (4) Architecture-Neutral (fixed primitive sizes across CPUs), (5) Robust (exceptions + strong typing), (6) Secure (bytecode verifier + sandbox), (7) Multithreaded, (8) High Performance (JIT compiler), (9) Distributed, (10) Dynamic."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "What was the original name of Java before it was renamed in 1995?",
            options: ["Coffee", "Oak", "HotJava", "ByteC"],
            answer: 1,
            explanation: "Java was originally named Oak by James Gosling for consumer electronics; HotJava was the first Java-enabled web browser."
          },
          {
            type: "MCQ",
            q: "Which Java feature allows 'hot' loops of bytecode to execute at near-native speed?",
            options: ["Javadoc", "Just-In-Time (JIT) Compiler", "Garbage Collector", "ClassLoader"],
            answer: 1,
            explanation: "The JIT compiler inside the JVM compiles frequently executed bytecode sequences directly into native machine instructions at runtime."
          }
        ]
      },
      {
        id: "u1-t2",
        title: "JDK, JRE, JVM & Bytecode Execution Flow",
        tags: ["JDK", "JRE", "JVM", "Bytecode", "JIT"],
        relatedPracticals: [1],
        sourceRef: "Introduction of Java.pdf (pp. 9–11, 19) • History & Evolution PDF (pp. 11, 18–20)",
        explanation: [
          "Understanding the nesting <strong>JDK ⊃ JRE ⊃ JVM</strong> is mandatory for every Java exam and viva. When you write <code>Hello.java</code>, the compiler <code>javac</code> checks syntax and types, then produces <strong>bytecode</strong> inside <code>Hello.class</code> — NOT machine code.",
          "<strong>JVM (Java Virtual Machine)</strong> is a <em>software</em> runtime engine that loads <code>.class</code> bytecode, verifies it, and translates/executes it on the host operating system using an interpreter + <strong>JIT compiler</strong>.",
          "Here is the classic exam trick: <strong>Java bytecode is platform-independent, but the JVM itself is platform-dependent!</strong> Windows has a Windows JVM, macOS has a macOS JVM, and Linux has a Linux JVM — that is precisely why the same <code>.class</code> file works on all three."
        ],
        keyPoints: [
          "<strong>JDK (Java Development Kit):</strong> JRE + developer tools (<code>javac</code>, <code>java</code>, <code>javadoc</code>, <code>jar</code>, <code>javap</code>).",
          "<strong>JRE (Java Runtime Environment):</strong> JVM + core standard class libraries (<code>java.lang</code>, <code>java.util</code>, etc.). Needed only to <em>run</em> Java programs.",
          "<strong>JVM:</strong> Software specification/implementation that executes bytecode, manages heap/stack memory, and runs Garbage Collection.",
          "<strong>Bytecode:</strong> Intermediate, compact, OS-neutral instruction set stored in <code>.class</code> files."
        ],
        analogy: {
          title: "Real-World Analogy — Sheet Music & Musicians",
          text: "Your <code>.java</code> source is a composer's rough notes. <code>javac</code> publishes clean <strong>sheet music (bytecode)</strong>. Every country's orchestra (JVM on Windows / macOS / Linux) reads the exact same sheet music and plays it on its own instruments (CPU/OS)."
        },
        diagram: {
          caption: "Compile & Execution Pipeline (from Introduction of Java.pdf)",
          ascii: `[ Hello.java ] ──( javac compiler )──► [ Hello.class (Bytecode) ]
                                                  │
                              ┌───────────────────┴───────────────────┐
                              ▼                                       ▼
                    [ Windows JVM + JIT ]                   [ Linux/macOS JVM + JIT ]
                              │                                       │
                              ▼                                       ▼
                   Windows Machine Code                   Linux/macOS Machine Code

           JDK = JRE + Development Tools (javac, jar, javadoc, javap)
           JRE = JVM + Java Standard Libraries (rt/modules)`
        },
        code: {
          filename: "CommandLineFlow.java",
          source: `// Step 1 (Compile): javac CommandLineFlow.java  --> creates CommandLineFlow.class
// Step 2 (Run)    : java CommandLineFlow Alice Bob
public class CommandLineFlow {
    public static void main(String[] args) {
        System.out.println("Bytecode is running on the JVM!");
        System.out.println("Args passed: " + args.length);
    }
}`,
          output: `Bytecode is running on the JVM!
Args passed: 2`
        },
        tables: [
          {
            caption: "JDK vs JRE vs JVM",
            headers: ["Component", "Contains", "Platform Dependent?", "Who Needs It?"],
            rows: [
              ["JDK", "JRE + javac, java, jar, javadoc, debugger", "Yes (OS-specific installer)", "Developers writing & compiling Java"],
              ["JRE", "JVM + core Java library classes", "Yes", "End-users running compiled .class / .jar"],
              ["JVM", "ClassLoader, Bytecode Verifier, Interpreter, JIT, GC", "Yes (different build per OS)", "Executes platform-independent bytecode"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Classic viva trap: <strong>&ldquo;Is JVM hardware or software?&rdquo;</strong> → Software! A virtual machine running on your OS.",
            "Classic viva trap: <strong>&ldquo;Is JVM platform-independent?&rdquo;</strong> → NO. Each OS requires its own JVM; <em>Java (bytecode)</em> is platform-independent.",
            "Remember what file <code>javac</code> produces: <code>.class</code> bytecode file (one per class in your source file)."
          ],
          questions: [
            {
              type: "Short",
              q: "Is Java platform-independent? Is JVM platform-independent? Justify.",
              a: "<strong>Yes</strong>, Java is platform-independent because <code>javac</code> produces OS-neutral <strong>bytecode (.class)</strong> that runs on any machine with a JVM. <strong>No</strong>, the JVM itself is platform-dependent because each OS (Windows, Linux, macOS) needs its own JVM implementation to convert bytecode into that OS's native machine instructions."
            },
            {
              type: "Long",
              q: "Explain JDK, JRE, and JVM with a neat diagram.",
              a: "Draw the concentric containment JDK ⊃ JRE ⊃ JVM plus the <code>.java → javac → .class → JVM → OS</code> pipeline. Explain tools in JDK (<code>javac</code>, <code>jar</code>, <code>javadoc</code>), libraries in JRE, and ClassLoader/Interpreter/JIT/GC in JVM."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which file does the javac compiler generate when compiling Student.java?",
            options: ["Student.exe", "Student.obj", "Student.class", "Student.jar"],
            answer: 2,
            explanation: "javac compiles Java source code (.java) into platform-independent bytecode stored in a .class file."
          },
          {
            type: "MCQ",
            q: "Which statement is TRUE about the JVM?",
            options: [
              "JVM is a hardware chip built into modern CPUs",
              "JVM is platform-independent; Java is platform-dependent",
              "JVM is platform-dependent software that makes Java platform-independent",
              "JVM compiles .class files into .java files"
            ],
            answer: 2,
            explanation: "The JVM is OS-specific software; because every OS has its own JVM, one .class bytecode file runs everywhere."
          }
        ]
      },
      {
        id: "u1-t3",
        title: "First Java Program, Class/File Rules, Naming & main()",
        tags: ["main()", "PascalCase", "camelCase", "CLI args"],
        relatedPracticals: [1],
        sourceRef: "Introduction of Java.pdf (pp. 13–19) • Class + Objects.pdf (p. 12) • History PDF (pp. 22–29)",
        explanation: [
          "Every Java program runs starting from a class containing the entry point <code>public static void main(String[] args)</code>. Each word has an exact job: <code>public</code> lets the JVM call it from outside, <code>static</code> lets the JVM call it without creating an object first, <code>void</code> returns nothing to the JVM, and <code>String[] args</code> receives command-line arguments.",
          "<strong>Class vs File rule:</strong> You can place multiple classes in a single <code>.java</code> file, but <strong>at most one class can be <code>public</code></strong>, and if there is a <code>public</code> class, the filename MUST match it exactly (case-sensitive!).",
          "<strong>Naming Conventions:</strong> Classes &amp; interfaces use <strong>PascalCase</strong> (e.g., <code>MyFirstProgram</code>, <code>SavingsAccount</code>); methods &amp; variables use <strong>camelCase</strong> (e.g., <code>calculateInterest()</code>, <code>firstNumber</code>); constants use <code>UPPER_SNAKE_CASE</code> (e.g., <code>MIN_BALANCE</code>)."
        ],
        keyPoints: [
          "Valid <code>main</code> variants from your notes: <code>String[] args</code>, <code>String []args</code>, <code>String args[]</code>, <code>String... args</code>, <code>static public void main(...)</code>, <code>public static final void main(...)</code>.",
          "You can <em>overload</em> <code>main()</code> (e.g., <code>main(char[] args)</code>), and the code compiles cleanly — the JVM always calls only <code>main(String[])</code>.",
          "Command-line arguments arrive as <code>String</code> values — parse numbers with <code>Integer.parseInt(args[i])</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Front Door Sign",
          text: "Imagine a hotel (your .java file) with several rooms (classes). Only one main lobby door can have the big public sign facing the street (<code>public class</code>), and the hotel's street name (filename) must match that public lobby. <code>main()</code> is the reception desk where the JVM checks in first."
        },
        code: {
          filename: "Welcome.java",
          source: `public class Welcome {
    // Entry point called by JVM
    public static void main(String[] args) {
        System.out.println("Welcome to CEUE203 OOP in Java!");
        int sum = 0;
        for (String arg : args) {
            sum += Integer.parseInt(arg);
        }
        System.out.println("Command-line sum = " + sum);
    }

    // Overloaded main: legal, NOT called automatically by JVM
    public static void main(char[] args) {
        System.out.println("Overloaded main");
    }
}`,
          output: `// Run: java Welcome 10 20 30
Welcome to CEUE203 OOP in Java!
Command-line sum = 60`
        },
        tables: [
          {
            caption: "Breakdown of public static void main(String[] args)",
            headers: ["Token", "Meaning / Why Required"],
            rows: [
              ["public", "JVM resides outside your package; it must be able to invoke main()"],
              ["static", "JVM invokes main() without instantiating an object of the class"],
              ["void", "main() returns no value back to the JVM"],
              ["main", "Predefined method name recognized by the JVM as program entry point"],
              ["String[] args", "Receives command-line arguments as an array of Strings (varargs String... also valid)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Memorize the <strong>exact 5-part explanation</strong> of <code>public static void main(String[] args)</code> — asked almost every year.",
            "Rule trap: <code>public class Animal2</code> inside <code>Animal.java</code> → <strong>compile-time error</strong>.",
            "Note that <code>args</code> is NOT a keyword; you can name it anything (e.g., <code>String[] a</code>)."
          ],
          questions: [
            {
              type: "Short",
              q: "Can a Java file contain two classes? Can both be public?",
              a: "Yes, one <code>.java</code> file can hold multiple classes, and <code>javac</code> emits one <code>.class</code> file per class. However, <strong>at most one</strong> top-level class may be <code>public</code>, and the filename must match that public class name."
            },
            {
              type: "Short",
              q: "What happens if main() is overloaded with main(char args[])?",
              a: "It compiles and runs without error. The JVM strictly looks for <code>main(String[])</code> as the entry point; the overloaded <code>main(char[])</code> only runs if you explicitly call it."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What happens when this file compiles and runs?",
            code: `public class MyClass {
    public static void main(String args[]) {
        System.out.println("In first main()");
    }
    public static void main(char args[]) {
        System.out.println('a');
    }
}`,
            options: [
              "Compile error: duplicate main method",
              "Prints: In first main()",
              "Prints: a",
              "Prints both lines"
            ],
            answer: 1,
            explanation: "Exact exam question from Class + Objects.pdf (p. 37)! Overloading main() is valid; JVM always launches main(String[])."
          },
          {
            type: "MCQ",
            q: "Which main() declaration is INVALID for starting a Java program?",
            options: [
              "static public void main(String[] args)",
              "public static void main(String... args)",
              "public static final void main(String[] a)",
              "public void main(String[] args)"
            ],
            answer: 3,
            explanation: "Without the static modifier, the JVM cannot call main() without creating an instance first, so it fails at launch."
          }
        ]
      },
      {
        id: "u1-t4",
        title: "Variables, Primitive Data Types & Stack vs Heap",
        tags: ["Primitives", "Defaults", "Local/Instance/Static", "Stack vs Heap"],
        relatedPracticals: [2],
        sourceRef: "Introduction of Java.pdf (pp. 15, 25–35) • History PDF (pp. 32–41)",
        explanation: [
          "Java splits all data types into two families: <strong>8 Primitive types</strong> (<code>boolean</code>, <code>char</code>, <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>) that hold raw values directly, and <strong>Non-Primitive (Reference) types</strong> (Classes, Interfaces, Arrays, Strings) that hold memory addresses pointing to objects.",
          "Based on where a variable is declared, Java has <strong>3 kinds of variables</strong>: <strong>Local</strong> (inside a method/constructor/block — no default value!), <strong>Instance</strong> (inside a class, outside methods — one copy per object), and <strong>Static</strong> (declared with <code>static</code> — one shared copy per class).",
          "<strong>Memory allocation:</strong> Method calls, local primitives, and reference variables live on the <strong>Stack</strong> (fast, LIFO, per-thread). Actual objects created with <code>new</code> (and their instance variables) live on the <strong>Heap</strong> (shared, garbage-collected)."
        ],
        keyPoints: [
          "Java <code>char</code> is <strong>2 bytes (16-bit Unicode)</strong>, not 1 byte like C!",
          "Default values apply <em>only</em> to instance and static fields — reading an uninitialized <strong>local variable</strong> is a compile-time error.",
          "Cannot access an instance variable directly from a <code>static</code> method like <code>main()</code> without an object reference."
        ],
        analogy: {
          title: "Real-World Analogy — Sticky Notes vs Warehouse",
          text: "The <strong>Stack</strong> is a neat pile of sticky notes on your desk (local variables for the method you're currently working on). The <strong>Heap</strong> is the large shared warehouse holding actual bulky boxes (objects). A reference variable on your sticky note just holds the warehouse aisle address!"
        },
        code: {
          filename: "VariablesDemo.java",
          source: `public class VariablesDemo {
    int x = 15;              // Instance variable (Heap, per object)
    static int y = 22;       // Static variable (shared across all objects)
    int defaultInt;          // Automatically initialized to 0

    public static void main(String[] args) {
        int z = 13;          // Local variable (Stack, MUST be initialized)
        System.out.println("Local z   = " + z);
        System.out.println("Static y  = " + y);

        VariablesDemo obj = new VariablesDemo();
        System.out.println("Instance x = " + obj.x);
        System.out.println("Default    = " + obj.defaultInt);
    }
}`,
          output: `Local z   = 13
Static y  = 22
Instance x = 15
Default    = 0`
        },
        tables: [
          {
            caption: "Java's 8 Primitive Data Types (from Introduction of Java.pdf)",
            headers: ["Data Type", "Size", "Default Value (Fields)", "Example Literal"],
            rows: [
              ["boolean", "1 bit (JVM-dependent)", "false", "true / false"],
              ["byte", "1 byte (8-bit)", "0", "(byte) 100"],
              ["short", "2 bytes (16-bit)", "0", "(short) 1000"],
              ["char", "2 bytes (16-bit Unicode)", "'\\u0000'", "'A'"],
              ["int", "4 bytes (32-bit)", "0", "42"],
              ["long", "8 bytes (64-bit)", "0L", "100000L"],
              ["float", "4 bytes (32-bit IEEE 754)", "0.0f", "3.14f"],
              ["double", "8 bytes (64-bit IEEE 754)", "0.0d", "3.14159"]
            ]
          },
          {
            caption: "Local vs Instance vs Static Variables",
            headers: ["Aspect", "Local", "Instance", "Static (Class)"],
            rows: [
              ["Declared inside", "Method, constructor, or block", "Class (outside methods)", "Class with <code>static</code> keyword"],
              ["Memory", "Stack", "Heap (inside object)", "Class/Metaspace area (1 copy)"],
              ["Default value?", "NO — must initialize before use", "Yes", "Yes"],
              ["Accessed in main()", "Directly", "Only via object (obj.x)", "Directly or ClassName.y"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Memorize all 8 primitive sizes &amp; default values (especially <code>char = 2 bytes '\\u0000'</code>, <code>float = 0.0f</code>, <code>long = 0L</code>).",
            "Explain why <code>int x = 15;</code> cannot be printed directly inside <code>main()</code> without <code>new VariablesDemo().x</code>."
          ],
          questions: [
            {
              type: "Short",
              q: "Differentiate between Stack memory and Heap memory in Java.",
              a: "<strong>Stack</strong> stores active method frames, local primitive variables, and object reference addresses; it follows LIFO and is freed automatically when a method returns. <strong>Heap</strong> stores all objects created with <code>new</code> (and their instance fields); it is shared across threads and reclaimed by Garbage Collection."
            },
            {
              type: "Short",
              q: "Why does static counter count objects accurately while an instance counter stays at 1?",
              a: "An instance variable allocates a fresh copy initialized to 0 inside every object, so incrementing it turns each object's own copy from 0 to 1. A <code>static</code> variable has only <strong>one shared copy</strong> for the entire class, so every constructor call increments the same counter (1, 2, 3…)."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "What is the size and default value of a char instance field in Java?",
            options: [
              "1 byte, '\\0'",
              "2 bytes, '\\u0000'",
              "2 bytes, ' '",
              "4 bytes, 0"
            ],
            answer: 1,
            explanation: "Java uses 16-bit Unicode for char, so its size is 2 bytes and its default field value is '\\u0000'."
          },
          {
            type: "Predict Output",
            q: "What happens here?",
            code: `class Test {
    public static void main(String[] args) {
        int localVal;
        System.out.println(localVal);
    }
}`,
            options: [
              "Prints 0",
              "Prints null",
              "Compile-time error: variable localVal might not have been initialized",
              "Runtime NullPointerException"
            ],
            answer: 2,
            explanation: "Unlike instance/static fields, local variables receive NO default value in Java and must be initialized before reading."
          }
        ]
      },
      {
        id: "u1-t5",
        title: "Operators, Numeric Promotion & Type Casting",
        tags: ["Operators", "Bitwise", "Promotion", "Casting"],
        relatedPracticals: [1, 2],
        sourceRef: "Final_Updated Mayuri prepared by Minal Java Strings.pdf (pp. 42–58)",
        explanation: [
          "Java supports <strong>Unary</strong> (<code>++</code>, <code>--</code>, <code>!</code>, <code>~</code>), <strong>Binary</strong> (arithmetic, relational, logical, bitwise <code>&amp; | ^ &lt;&lt; &gt;&gt; &gt;&gt;&gt;</code>, assignment), and <strong>Ternary</strong> (<code>cond ? a : b</code>) operators. All integer types in Java are signed using <strong>two's complement</strong>.",
          "When evaluating binary arithmetic expressions, Java automatically applies the <strong>4 Numeric Promotion Rules</strong> from your notes: (1) smaller type promotes to larger type, (2) integral promotes to floating-point if mixed, (3) <code>byte</code>, <code>short</code>, and <code>char</code> are <em>always</em> promoted to <code>int</code> before any binary arithmetic op, and (4) the result takes the promoted type.",
          "Going from smaller → larger (e.g., <code>int → double</code>) is <strong>widening (implicit)</strong>. Going from larger → smaller (e.g., <code>double → int</code> or <code>int → short</code>) requires an <strong>explicit cast</strong> and may truncate or overflow (e.g., <code>(short) 1921222</code> becomes <code>20678</code>)."
        ],
        keyPoints: [
          "<code>short x = 10; short y = 3; short z = x / y;</code> → <strong>compile error!</strong> Result of <code>x / y</code> is <code>int</code> (Rule 3).",
          "In <code>++x * 5 / x-- + --x</code> starting with <code>x = 3</code>, Java evaluates operands strictly <strong>left-to-right</strong>: <code>4 * 5 / 4 + 2 = 20 / 4 + 2 = 7</code>, leaving <code>x = 2</code>.",
          "Bitwise shift right <code>&gt;&gt;</code> preserves sign bit; unsigned shift <code>&gt;&gt;&gt;</code> fills left with zeros."
        ],
        analogy: {
          title: "Real-World Analogy — Pouring Water Between Cups",
          text: "Pouring from a small cup (<code>int</code>) into a big bucket (<code>double</code>) never spills — Java does it automatically (widening). Pouring from a bucket into a small cup needs you to say &ldquo;I know it might spill!&rdquo; — that's an explicit cast <code>(int) value</code>."
        },
        code: {
          filename: "PromotionAndCasting.java",
          source: `public class PromotionAndCasting {
    public static void main(String[] args) {
        int x = 3;
        int y = ++x * 5 / x-- + --x; // 4 * 5 / 4 + 2 = 7
        System.out.println("x is " + x);
        System.out.println("y is " + y);

        short a = 10, b = 3;
        // short c = a / b; // ERROR: promoted to int!
        short c = (short) (a / b);
        System.out.println("short c = " + c);

        short overflow = (short) 1921222; // Narrowing cast overflows
        System.out.println("overflow = " + overflow);
    }
}`,
          output: `x is 2
y is 7
short c = 3
overflow = 20678`
        },
        tables: [
          {
            caption: "4 Numeric Promotion Rules (Exam Classic)",
            headers: ["Rule #", "Rule Summary", "Example & Resulting Type"],
            rows: [
              ["Rule 1", "Different sizes → promote smaller to larger", "<code>int x = 1; long y = 33;</code> → <code>x * y</code> is <strong>long</strong>"],
              ["Rule 2", "Integral + floating-point → promote to floating-point", "<code>double x = 39.21; float y = 2.1f;</code> → <code>x + y</code> is <strong>double</strong>"],
              ["Rule 3", "byte, short, char ALWAYS promote to int first", "<code>short x = 10, y = 3;</code> → <code>x / y</code> is <strong>int</strong>"],
              ["Rule 4", "Result matches the promoted operand type", "<code>short * float / double</code> → <strong>double</strong>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Practice tracing <code>++x * 5 / x-- + --x</code> (literally slide p. 57 in your lecture PDF!).",
            "Watch for missing <code>f</code> suffix: <code>float y = 2.1;</code> fails to compile because <code>2.1</code> is a <code>double</code> literal!"
          ],
          questions: [
            {
              type: "Short",
              q: "What is the resulting data type of (short x = 14; float y = 13; double z = 30; x * y / z)?",
              a: "<code>x</code> promotes to <code>int</code> (Rule 3), then to <code>float</code> with <code>y</code> (Rule 2), then <code>(x * y)</code> promotes to <code>double</code> with <code>z</code> (Rule 1). Final type: <strong>double</strong>."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What is printed by the slide p. 57 expression?",
            code: `int x = 3;
int y = ++x * 5 / x-- + --x;
System.out.println("x=" + x + ", y=" + y);`,
            options: ["x=2, y=7", "x=2, y=5", "x=3, y=7", "x=1, y=8"],
            answer: 0,
            explanation: "Left-to-right: ++x yields 4 (x=4); 4*5=20; x-- yields 4 (x=3); 20/4=5; --x yields 2 (x=2); 5+2=7."
          },
          {
            type: "MCQ",
            q: "Given short a = 5; short b = 2; what is the type of (a + b)?",
            options: ["short", "byte", "int", "long"],
            answer: 2,
            explanation: "By Numeric Promotion Rule 3, byte, short, and char operands are promoted to int before binary arithmetic."
          }
        ]
      },
      {
        id: "u1-t6",
        title: "Procedural vs Object-Oriented Thinking",
        tags: ["OOP Paradigm", "Procedural", "BMI Example", "Encapsulation"],
        relatedPracticals: [2],
        sourceRef: "Object_Oriented_Thinking.pdf (pp. 1–2)",
        explanation: [
          "The <strong>procedural paradigm</strong> (like C) focuses on writing functions/methods that operate on separate, globally passed data. As programs grow large, any function can accidentally corrupt shared data, making code hard to maintain.",
          "The <strong>object-oriented paradigm</strong> couples <strong>data (state/attributes)</strong> and <strong>methods (behavior/operations)</strong> together inside self-contained <strong>objects</strong>. For example, in the BMI problem from your lecture PDF, instead of loose variables <code>weight</code> and <code>height</code> passed across functions, a <code>BMI</code> class owns them and exposes <code>getBMI()</code> and <code>getStatus()</code>.",
          "OOP builds on four pillars: <strong>Encapsulation</strong> (protecting state), <strong>Inheritance</strong> (reusing/extending classes), <strong>Polymorphism</strong> (one call, subtype-specific behavior), and <strong>Abstraction</strong> (exposing clean contracts)."
        ],
        keyPoints: [
          "OOP = Procedural power + data and behavior coupled into objects.",
          "Objects mirror real-world entities: <code>Account</code>, <code>Customer</code>, <code>Thermostat</code>, <code>BMI</code>.",
          "In Java, <code>weight</code> and <code>height</code> stay <code>private</code> inside <code>BMI</code>; callers ask the object to compute its BMI."
        ],
        analogy: {
          title: "Real-World Analogy — ATM Machine vs Open Cash Drawer",
          text: "Procedural code is like leaving cash in an open drawer where anyone's hand can edit the number. An object is an ATM machine: cash (<code>private</code> data) is locked inside, and you interact only through approved buttons (<code>public</code> methods)."
        },
        code: {
          filename: "BMIDemo.java",
          source: `class BMI {
    private final String name;
    private final double weightPounds; // 1 lb = 0.45359237 kg
    private final double heightInches; // 1 in = 0.0254 m

    public BMI(String name, double weightPounds, double heightInches) {
        this.name = name;
        this.weightPounds = weightPounds;
        this.heightInches = heightInches;
    }

    public double getBMI() {
        double kg = weightPounds * 0.45359237;
        double m = heightInches * 0.0254;
        return kg / (m * m);
    }

    public String getStatus() {
        double bmi = getBMI();
        if (bmi < 18.5) return "Underweight";
        if (bmi < 25.0) return "Normal";
        if (bmi < 30.0) return "Overweight";
        return "Obese";
    }
}

public class BMIDemo {
    public static void main(String[] args) {
        BMI p = new BMI("Riya", 132, 65);
        System.out.printf("BMI: %.2f (%s)%n", p.getBMI(), p.getStatus());
    }
}`,
          output: `BMI: 21.96 (Normal)`
        },
        tables: [
          {
            caption: "Procedural Programming vs Object-Oriented Programming",
            headers: ["Feature", "Procedural (e.g., C)", "Object-Oriented (e.g., Java)"],
            rows: [
              ["Focus", "Functions / step-by-step procedures", "Objects &amp; operations on objects"],
              ["Data &amp; Logic", "Kept separate", "Coupled together inside classes"],
              ["Data Security", "Low (global data exposed)", "High (private fields + accessors)"],
              ["Reusability", "Limited to copying functions", "High (inheritance, interfaces, generics)"],
              ["Design direction", "Top-down", "Bottom-up / entity-driven"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Quote the exact definition from <code>Object_Oriented_Thinking.pdf</code>: <em>&ldquo;The object-oriented paradigm couples data and methods together into objects.&rdquo;</em>"
          ],
          questions: [
            {
              type: "Short",
              q: "How does OOP improve upon the procedural paradigm?",
              a: "It combines procedural logic with encapsulation — binding data and methods into objects, controlling access via modifiers, enabling code reuse via inheritance/polymorphism, and matching real-world domain models so large programs stay maintainable."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "What is the primary focus of the object-oriented paradigm?",
            options: [
              "Global variables shared by all functions",
              "Coupling data and methods together into objects",
              "Eliminating all loops and conditionals",
              "Avoiding classes for simple programs"
            ],
            answer: 1,
            explanation: "OOP couples state (data fields) and behavior (methods) into objects that represent real-world entities."
          },
          {
            type: "MCQ",
            q: "In the BMI class above, why are weightPounds and heightInches declared private?",
            options: [
              "To make arithmetic faster",
              "To enforce encapsulation and prevent invalid outside modification",
              "Because Java forbids public double fields",
              "So garbage collection skips them"
            ],
            answer: 1,
            explanation: "Making fields private hides internal representation and enforces encapsulation."
          }
        ]
      },
      {
        id: "u1-t7",
        title: "Modern Java Basics: enum, record & switch Expressions",
        tags: ["enum", "record", "switch expression", "JDK 17+"],
        relatedPracticals: [1, 4],
        sourceRef: "CEUE203 Practical 1 (JDK 17+ Lab Foundation)",
        explanation: [
          "Starting right from <strong>Practical 1 (MiniBank)</strong>, CEUE203 uses three crisp modern Java features (standard in JDK 17+) that replace verbose boilerplate with safe, readable code:",
          "<strong><code>enum</code></strong> defines a fixed, type-safe set of named constants (like <code>Coin { ONE, TWO, FIVE, TEN }</code> or <code>MenuOption { OPEN_ACCOUNT, DEPOSIT, WITHDRAW, TRANSFER, EXIT }</code>). You can never pass an invalid string or typo!",
          "<strong><code>record</code></strong> (JDK 16+) is a compact, immutable (read-only) data carrier class. One line — <code>record BankInfo(String name, String branch) {}</code> — automatically generates a <code>private final</code> field per component, canonical constructor, accessor methods (<code>name()</code>, <code>branch()</code>), <code>equals()</code>, <code>hashCode()</code>, and <code>toString()</code>.",
          "<strong><code>switch</code> expression</strong> (JDK 14+) uses arrow syntax <code>case X -&gt; value</code>, returns a value directly, has <strong>no accidental fall-through</strong>, and forces exhaustiveness over enums."
        ],
        keyPoints: [
          "Record accessors have <strong>no <code>get</code> prefix</strong>: use <code>info.name()</code>, not <code>info.getName()</code>.",
          "Records are implicitly <code>final</code> — they cannot extend another class (but can implement interfaces).",
          "In a switch expression with <code>-&gt;</code>, you never need <code>break;</code> — and the whole expression ends with a semicolon <code>;</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Printed Receipt vs Blank Notebook",
          text: "A regular class is a blank notebook you can erase and rewrite. A <code>record</code> is a <strong>printed bank receipt</strong> — created once with fixed values, readable by everyone, impossible to tamper with. An <code>enum</code> is a <strong>printed dropdown menu</strong> where only valid options exist."
        },
        code: {
          filename: "ModernBasics.java",
          source: `enum Coin { ONE, TWO, FIVE, TEN }

record BankInfo(String name, String branch) {}

public class ModernBasics {
    public static void main(String[] args) {
        BankInfo info = new BankInfo("MiniBank", "CSPIT Changa");
        System.out.println(info);            // auto toString()
        System.out.println(info.branch());   // accessor has no 'get'

        Coin c = Coin.FIVE;
        int value = switch (c) {
            case ONE  -> 1;
            case TWO  -> 2;
            case FIVE -> 5;
            case TEN  -> 10;
        };
        System.out.println("Coin value = " + value);
    }
}`,
          output: `BankInfo[name=MiniBank, branch=CSPIT Changa]
CSPIT Changa
Coin value = 5`
        },
        tables: [
          {
            caption: "Traditional switch Statement vs Modern switch Expression",
            headers: ["Feature", "Traditional switch Statement", "Modern switch Expression (JDK 14+)"],
            rows: [
              ["Syntax", "<code>case X: ... break;</code>", "<code>case X -&gt; value;</code>"],
              ["Returns a value?", "NO (mutates external variable)", "YES — assigns directly to a variable"],
              ["Fall-through bugs?", "YES if break is forgotten", "NO automatic fall-through"],
              ["Exhaustiveness check", "Not enforced", "Compiler verifies all enum constants covered"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "These exact 3 concepts are in the <strong>Practical 1 Key Questions &amp; Viva Rubric (30%)</strong>!",
            "Know what Java auto-generates for a <code>record</code>: private final fields, constructor, component accessors, <code>equals</code>, <code>hashCode</code>, <code>toString</code>."
          ],
          questions: [
            {
              type: "Short",
              q: "Why is an enum preferred over String/int constants for a fixed set of menu options?",
              a: "An <code>enum</code> enforces compile-time type safety (invalid values cannot even compile), makes switch expressions exhaustive, produces self-documenting code, and can even hold fields/methods."
            },
            {
              type: "Short",
              q: "What does Java auto-generate when you declare a record?",
              a: "Private final fields for each component, a canonical constructor, accessor methods named identically to the fields (no <code>get</code> prefix), plus properly implemented <code>equals()</code>, <code>hashCode()</code>, and <code>toString()</code>."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "For record Vehicle(String number, String type) {}, how do you read the vehicle type?",
            options: ["v.getType()", "v.type()", "v.readType()", "v.Vehicle.type"],
            answer: 1,
            explanation: "Record accessor methods match the component name directly — v.type(), without a 'get' prefix."
          },
          {
            type: "MCQ",
            q: "What advantage does arrow syntax (->) in a switch expression give over colon (:) statements?",
            options: [
              "It runs inside a separate thread",
              "No fall-through occurs, so break is not needed",
              "It allows modifying enum constants at runtime",
              "It skips type checking"
            ],
            answer: 1,
            explanation: "Arrow cases execute only the matched branch without falling through into subsequent cases."
          }
        ]
      }
    ]
  },

  /* ===================================================================
     UNIT 2: Class Fundamentals, Objects & Nested Classes
     =================================================================== */
  {
    id: "u2",
    number: 2,
    title: "Class Fundamentals, Objects & Nested Classes",
    shortTitle: "Classes, Objects & Nested",
    sourceFiles: [
      "Class + Objects.pdf",
      "Class Fundamentals.pdf"
    ],
    summary:
      "Blueprints & references, constructors & chaining, overloading & recursion, passing/returning objects, static/final/encapsulation, inner & static nested classes, and garbage collection.",
    topics: [
      {
        id: "u2-t1",
        title: "Classes, Objects, new Operator & Reference Variables",
        tags: ["Class", "Object", "new", "Reference Aliasing"],
        relatedPracticals: [2],
        sourceRef: "Class + Objects.pdf (pp. 2–10, 36–40)",
        explanation: [
          "A <strong>class</strong> is a user-defined blueprint combining state (attributes/fields) and behavior (methods) of a real-world entity — like the <code>Panda</code> (color, weight, eat, sleep) or <code>Car</code> examples in your lecture PDF.",
          "An <strong>object</strong> is a concrete instance allocated dynamically on the Heap using the <code>new</code> keyword. Writing <code>Panda p1;</code> only creates a <strong>reference variable</strong> (pointing to nothing / <code>null</code>); <code>p1 = new Panda();</code> actually allocates memory.",
          "<strong>Reference aliasing trap:</strong> Writing <code>Panda p2 = p1;</code> does <em>NOT</em> copy the object! Both <code>p1</code> and <code>p2</code> point to the exact same Heap object — mutating through <code>p2</code> changes what <code>p1</code> sees. Setting <code>p1 = null;</code> leaves the object alive because <code>p2</code> still references it."
        ],
        keyPoints: [
          "<code>new Employee();</code> with no variable assigned is called an <strong>anonymous object</strong> — useful for one-time method calls, immediately eligible for GC afterward.",
          "Unlike C++, in Java all class objects MUST be explicitly allocated with <code>new</code> on the heap.",
          "Calling a method on an uninitialized/<code>null</code> reference throws <code>NullPointerException</code> (or fails to compile if local)."
        ],
        analogy: {
          title: "Real-World Analogy — House Blueprint & Spare Keys",
          text: "The <code>class</code> is the architect's blueprint (costs zero bricks). <code>new House()</code> builds an actual house on a plot (Heap). Doing <code>House key2 = key1;</code> just cuts a <strong>duplicate key to the same house</strong> — painting the walls using <code>key2</code> changes the house you enter with <code>key1</code>!"
        },
        code: {
          filename: "PandaDemo.java",
          source: `class Panda {
    String color;
    double weight;

    void show() {
        System.out.println("Panda [color=" + color + ", weight=" + weight + "]");
    }
}

public class PandaDemo {
    public static void main(String[] args) {
        Panda p1 = new Panda();
        p1.color = "Black & White";
        p1.weight = 95.5;

        Panda p2 = p1;       // Reference copy ONLY (same object on Heap!)
        p2.weight = 102.0;   // Mutates the shared object

        p1.show();           // Shows 102.0!
        p1 = null;           // Object still reachable via p2
        p2.show();
    }
}`,
          output: `Panda [color=Black & White, weight=102.0]
Panda [color=Black & White, weight=102.0]`
        },
        tables: [
          {
            caption: "Class vs Object",
            headers: ["Aspect", "Class", "Object"],
            rows: [
              ["Concept", "Logical blueprint / template", "Physical runtime instance"],
              ["Memory allocation", "No instance memory allocated on declaration", "Allocated on Heap by <code>new</code>"],
              ["Count", "Declared once", "Many objects can be created from one class"],
              ["Example", "<code>class Account { ... }</code>", "<code>Account a1 = new Account();</code>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Explain reference assignment (<code>p2 = p1</code>) clearly with a box-and-arrow diagram — very popular output-tracing question!"
          ],
          questions: [
            {
              type: "Short",
              q: "What is an anonymous object in Java? Give an example.",
              a: "An object created with <code>new</code> without storing its reference in a variable, e.g., <code>new Rectangle(4, 5).area();</code>. It can only be used once and immediately becomes eligible for garbage collection."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What does this print?",
            code: `class Box { int v = 4; }
Box b1 = new Box();
Box b2 = b1;
b2.v = 11;
b1 = null;
System.out.println(b2.v);`,
            options: ["4", "11", "null", "NullPointerException"],
            answer: 1,
            explanation: "b1 and b2 point to the same object. Changing b2.v sets it to 11. Setting b1 = null only clears b1's arrow; b2 still reaches the object."
          },
          {
            type: "MCQ",
            q: "Which statement creates a genuine second copy of a Panda object?",
            options: [
              "Panda p2 = p1;",
              "Panda p2; p2 = p1;",
              "Panda p2 = new Panda(); (and copy fields)",
              "Panda p2 = null;"
            ],
            answer: 2,
            explanation: "Assigning references only copies the address. A new heap object requires new (or clone())."
          }
        ]
      },
      {
        id: "u2-t2",
        title: "Constructors, Overloading, Chaining & Copying Objects",
        tags: ["Constructor", "this()", "Copy Object", "Overloading"],
        relatedPracticals: [2],
        sourceRef: "Class + Objects.pdf (pp. 13–17) • Class Fundamentals.pdf (pp. 2–5)",
        explanation: [
          "A <strong>constructor</strong> is a special block automatically called whenever an object is created with <code>new</code> to initialize its state immediately. It has the <strong>exact same name as the class</strong> and <strong>NO return type — not even <code>void</code></strong>.",
          "If you write <em>zero</em> constructors, Java inserts a hidden no-arg <strong>default constructor</strong>. Once you write ANY parameterized constructor, Java stops supplying the default no-arg constructor!",
          "<strong>Constructor Chaining with <code>this(...)</code>:</strong> An overloaded constructor can delegate to another constructor in the same class via <code>this(...)</code> — it MUST be the very first line inside the constructor. This avoids duplicated setup logic (used directly in Practical 2's <code>Account(owner) → this(owner, 0)</code> and <code>Thermostat(loc) → this(loc, 22)</code>).",
          "<strong>Important note from Class Fundamentals.pdf:</strong> Java has <em>no built-in C++-style copy constructor</em>, but you can copy object values in 3 ways: (1) writing a constructor taking the same class type, (2) assigning field-by-field, or (3) overriding <code>Object.clone()</code>."
        ],
        keyPoints: [
          "If you accidentally put <code>void</code> in front of a constructor name, it becomes a regular method (NOT a constructor!).",
          "Constructors cannot be <code>static</code>, <code>final</code>, or <code>abstract</code> because they belong to object creation and are never inherited.",
          "<code>this(...)</code> must be the <strong>first statement</strong> in a constructor."
        ],
        analogy: {
          title: "Real-World Analogy — Factory Assembly Setup",
          text: "A constructor is the initial setup checklist run before a new phone leaves the factory box (language set, battery calibrated). Constructor chaining (<code>this(name, 0)</code>) is when the &ldquo;standard box&rdquo; order forwards to the &ldquo;full custom box&rdquo; assembly line with default accessories filled in."
        },
        code: {
          filename: "AccountConstructorDemo.java",
          source: `class MiniAccount {
    private final String owner;
    private long balance;

    // 1. Parameterized constructor
    MiniAccount(String owner, long balance) {
        this.owner = owner;
        this.balance = balance;
    }

    // 2. Overloaded constructor chaining with this()
    MiniAccount(String owner) {
        this(owner, 0); // MUST be line 1
    }

    // 3. Copy-via-constructor pattern (C++ copy-constructor style)
    MiniAccount(MiniAccount other) {
        this(other.owner, other.balance);
    }

    void show() {
        System.out.println(owner + " -> Rs. " + balance);
    }
}

public class AccountConstructorDemo {
    public static void main(String[] args) {
        MiniAccount a1 = new MiniAccount("Riya", 5000);
        MiniAccount a2 = new MiniAccount("Aarav");
        MiniAccount a3 = new MiniAccount(a1);
        a1.show(); a2.show(); a3.show();
    }
}`,
          output: `Riya -> Rs. 5000
Aarav -> Rs. 0
Riya -> Rs. 5000`
        },
        tables: [
          {
            caption: "Constructor vs Regular Method",
            headers: ["Feature", "Constructor", "Method"],
            rows: [
              ["Purpose", "Initialize newly created object", "Expose object behavior/operations"],
              ["Name", "Must match class name exactly", "Any valid camelCase identifier"],
              ["Return type", "NONE (not even void)", "Mandatory (void or type)"],
              ["Invocation", "Implicitly called by <code>new</code>", "Explicitly called via obj.method()"],
              ["Compiler default", "Provided if none declared", "Never auto-generated"],
              ["Inherited?", "NO (only chained via super())", "YES (unless private/static)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Know all <strong>3 ways to copy objects in Java</strong> (from <code>Class Fundamentals.pdf</code> p. 2): (1) via constructor, (2) copying fields directly, (3) <code>Object.clone()</code>.",
            "Remember why a constructor cannot be declared <code>final</code>: constructors are never inherited, so overriding them isn't possible."
          ],
          questions: [
            {
              type: "Short",
              q: "Does Java automatically provide a default constructor if you define a parameterized one?",
              a: "<strong>No.</strong> Java only synthesizes a no-arg default constructor when a class declares <em>no constructors at all</em>. If you add <code>Account(String name)</code>, calling <code>new Account()</code> causes a compile error unless you explicitly write a no-arg constructor."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which of the following is TRUE about a Java constructor?",
            options: [
              "It must have return type void",
              "this() can be placed on any line inside it",
              "It can be overloaded with different parameter lists",
              "It can be declared final to prevent overriding"
            ],
            answer: 2,
            explanation: "Constructors have no return type, this() must be line 1, and constructors cannot be final. Overloading them is completely standard!"
          },
          {
            type: "MCQ",
            q: "Which is NOT one of the three ways to copy object values mentioned in Class Fundamentals.pdf?",
            options: [
              "By constructor taking the same class type",
              "By assigning field values of one object to another",
              "By clone() method of Object class",
              "By using Java's built-in automatic copy constructor"
            ],
            answer: 3,
            explanation: "Java has no automatic C++-style copy constructor — you must implement one of the three manual approaches."
          }
        ]
      },
      {
        id: "u2-t3",
        title: "Method Overloading & Recursion",
        tags: ["Method Signature", "Overloading", "Recursion"],
        relatedPracticals: [1, 2],
        sourceRef: "Class + Objects.pdf (pp. 11, 18, 23) • Class Fundamentals.pdf (p. 6)",
        explanation: [
          "A Java <strong>method signature</strong> consists of the <strong>method name + parameter list (count, data types, and order)</strong>. Notice what is <em>NOT</em> part of the compile-time signature: the return type!",
          "<strong>Method Overloading</strong> (compile-time polymorphism) lets multiple methods in the same class share a name as long as their parameter lists differ in: (1) <strong>number of parameters</strong>, (2) <strong>data types of parameters</strong>, or (3) <strong>order of parameters</strong>. Changing <em>only</em> the return type causes a compile error.",
          "<strong>Recursion</strong> is when a method calls itself to solve a smaller sub-problem until reaching a <strong>base case</strong>. It often reads cleaner (e.g., factorial, GCD for Fraction in P3, QuickSort), though iterative loops avoid extra call-stack overhead."
        ],
        keyPoints: [
          "Overloading gives &ldquo;one interface, multiple methods&rdquo; — e.g., <code>System.out.println()</code> is overloaded for <code>int</code>, <code>String</code>, <code>boolean</code>, <code>Object</code>, etc.",
          "Always guard recursive methods with a reachable <strong>base case</strong>, or the JVM throws <code>StackOverflowError</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Russian Nesting Dolls",
          text: "Overloading is like a single &ldquo;Open&rdquo; button on your computer that handles a PDF, MP3, or ZIP differently depending on what you hand it. Recursion is like Russian nesting dolls — opening each doll reveals a smaller identical doll until you hit the smallest solid doll (base case)."
        },
        code: {
          filename: "OverloadAndRecursion.java",
          source: `public class OverloadAndRecursion {
    static int add(int a, int b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }        // # of params
    static double add(double a, double b) { return a + b; }          // type of params
    static void show(int a, String s) { System.out.println(a + s); } // order
    static void show(String s, int a) { System.out.println(s + a); } // reversed order

    static int gcd(int a, int b) {
        if (b == 0) return Math.abs(a); // base case
        return gcd(b, a % b);           // recursive step
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2, 3, 4));
        System.out.println(add(2.5, 3.5));
        System.out.println("gcd(24, 36) = " + gcd(24, 36));
    }
}`,
          output: `5
9
6.0
gcd(24, 36) = 12`
        },
        tables: [
          {
            caption: "3 Valid Ways to Overload Methods",
            headers: ["Way", "Example Pair", "Valid?"],
            rows: [
              ["Different number of parameters", "<code>sum(int, int)</code> vs <code>sum(int, int, int)</code>", "YES"],
              ["Different data types", "<code>sum(int, int)</code> vs <code>sum(double, double)</code>", "YES"],
              ["Different parameter order", "<code>log(int, String)</code> vs <code>log(String, int)</code>", "YES"],
              ["Only different return type", "<code>int f(int)</code> vs <code>double f(int)</code>", "NO (Compile error)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Write all 3 ways to overload methods with short examples — classic 3-mark or 4-mark question.",
            "Remember: <code>gcd(a, b)</code> recursion directly powers <strong>Practical 3 Part A #3 (Fraction)</strong>."
          ],
          questions: [
            {
              type: "Short",
              q: "Can two methods in the same class have the same name and parameters but different return types?",
              a: "<strong>No.</strong> Java determines which overloaded method to invoke using only the method name and parameter list (not the return type), so the compiler rejects them as duplicate declarations."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which pair does NOT constitute valid method overloading?",
            options: [
              "void f(int a) and void f(int a, int b)",
              "void f(int a) and void f(double a)",
              "int f(int a) and double f(int a)",
              "void f(int a, char b) and void f(char b, int a)"
            ],
            answer: 2,
            explanation: "Differing only by return type is illegal for method overloading in Java."
          },
          {
            type: "MCQ",
            q: "What happens if a recursive method is missing its base case?",
            options: [
              "It returns 0 automatically",
              "Compile-time error",
              "Throws StackOverflowError at runtime",
              "Throws ArithmeticException"
            ],
            answer: 2,
            explanation: "Each call pushes a new frame onto the call stack until the JVM runs out of stack space and throws StackOverflowError."
          }
        ]
      },
      {
        id: "u2-t4",
        title: "Passing & Returning Objects (Call-by-Value Nuance)",
        tags: ["Call by Value", "Object Parameter", "Returning Object"],
        relatedPracticals: [2, 3],
        sourceRef: "Class + Objects.pdf (pp. 19–22) • Class Fundamentals.pdf (pp. 7–9)",
        explanation: [
          "<strong>Strict Java truth:</strong> Java ALWAYS uses <strong>call-by-value</strong> for every argument — both primitives and object references!",
          "For a <strong>primitive</strong>, the method gets a copy of the numeric value; changing it inside the method never affects the caller's variable.",
          "For an <strong>object reference</strong>, the method gets a <em>copy of the reference (memory address)</em> pointing to the SAME Heap object. So mutating the object's <em>fields</em> inside the method (<code>acc.balance += 500</code>) IS visible to the caller — which is why Class Fundamentals notes objects <em>act as if</em> passed by reference — yet reassigning the parameter variable itself (<code>acc = new Account()</code>) does NOT affect the caller's reference!"
        ],
        keyPoints: [
          "Methods can also <strong>return objects</strong> (e.g., <code>static Point midpoint(Point a, Point b)</code> or <code>CommandParser.parse(line)</code> in Practical 4).",
          "Factory methods return newly constructed objects to keep callers clean."
        ],
        analogy: {
          title: "Real-World Analogy — Sharing a Google Doc Link",
          text: "Passing an object in Java is like texting a friend a <strong>copy of the link</strong> to your Google Doc. Your friend can edit the text inside the doc and you'll see the change — but if your friend replaces the link on their phone with a blank doc, your original link still points to your doc!"
        },
        code: {
          filename: "PassReturnObject.java",
          source: `class Counter {
    int value;
    Counter(int value) { this.value = value; }

    Counter addAndReturnNew(int delta) {
        return new Counter(this.value + delta); // Returning a new object
    }
}

public class PassReturnObject {
    static void mutatePrimitive(int x) { x = 999; }
    static void mutateObject(Counter c) {
        c.value += 50;           // Visible to caller (same Heap object)
        c = new Counter(0);      // Local reference reassigned (NOT visible!)
    }

    public static void main(String[] args) {
        int n = 10;
        mutatePrimitive(n);
        System.out.println("Primitive n = " + n);

        Counter c = new Counter(100);
        mutateObject(c);
        System.out.println("Object c.value = " + c.value);

        Counter c2 = c.addAndReturnNew(25);
        System.out.println("Returned c2.value = " + c2.value);
    }
}`,
          output: `Primitive n = 10
Object c.value = 150
Returned c2.value = 175`
        },
        tables: [
          {
            caption: "Call-by-Value Behavior: Primitives vs Object References",
            headers: ["Action Inside Method", "Primitive Argument", "Object Reference Argument"],
            rows: [
              ["What is copied into parameter?", "Actual value (e.g., 10)", "Copy of reference address"],
              ["Modify parameter directly (<code>p = ...</code>)", "Caller unchanged", "Caller reference unchanged"],
              ["Modify object field (<code>p.x = ...</code>)", "N/A", "<strong>Caller sees the change!</strong>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Nuanced viva answer: <em>&ldquo;Java is strictly pass-by-value; for objects, the value passed is a copy of the reference.&rdquo;</em>"
          ],
          questions: [
            {
              type: "Short",
              q: "Is Java call-by-value or call-by-reference when passing an object?",
              a: "Strictly <strong>call-by-value</strong> — a copy of the object reference (address) is passed. Modifying the object's fields affects the caller's object (same Heap instance), which makes it look like call-by-reference, but reassigning the parameter to a new object leaves the caller unchanged."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What is printed?",
            code: `class Num { int v = 1; }
static void change(Num n) {
    n.v = 5;
    n = new Num();
    n.v = 99;
}
public static void main(String[] args) {
    Num a = new Num();
    change(a);
    System.out.println(a.v);
}`,
            options: ["1", "5", "99", "Compile error"],
            answer: 1,
            explanation: "n.v = 5 mutates the original object that 'a' still points to. n = new Num() only rebinds the local copy of the reference."
          },
          {
            type: "MCQ",
            q: "Can a Java method return a newly constructed object?",
            options: [
              "No, only primitives and Strings",
              "Yes — returning a reference to the Heap object",
              "Only inside static methods",
              "Only if the class implements Serializable"
            ],
            answer: 1,
            explanation: "Methods can return any class/interface/array type; only the reference to the Heap object is returned."
          }
        ]
      },
      {
        id: "u2-t5",
        title: "static, final & Encapsulation",
        tags: ["static", "final", "Encapsulation", "Getters/Setters"],
        relatedPracticals: [2],
        sourceRef: "Class + Objects.pdf (pp. 24–25) • CEUE203 Practical 2",
        explanation: [
          "<strong><code>static</code></strong> marks class-level members shared across all instances: static fields (e.g., <code>accountCounter</code> generating <code>AC0001</code>, <code>AC0002</code> in Practical 2), static helper methods (called as <code>ClassName.method()</code> without an object), and static initializer blocks (run once when the class loads).",
          "<strong><code>final</code></strong> locks things down in three ways from <code>Class + Objects.pdf</code>: (1) <strong>final variable</strong> = constant (initialized once at declaration or in every constructor — e.g., <code>private final String accountNumber</code>), (2) <strong>final method</strong> = cannot be overridden by subclasses, (3) <strong>final class</strong> = cannot be inherited (e.g., <code>String</code>).",
          "<strong>Encapsulation</strong> keeps fields <code>private</code> and exposes controlled <code>public</code> methods — e.g., <code>Account</code> has NO <code>setBalance()</code>! Balance can change only via validated <code>deposit()</code> and <code>withdraw()</code>."
        ],
        keyPoints: [
          "A <code>static</code> method CANNOT directly use <code>this</code>, <code>super</code>, or non-static instance variables.",
          "A blank <code>final</code> instance variable must be assigned inside <em>every</em> constructor.",
          "Reassigning a <code>final</code> variable gives a <strong>compile-time error</strong>."
        ],
        analogy: {
          title: "Real-World Analogy — Bank Vault & Account Number",
          text: "Your bank account number is engraved on stone (<code>final</code> — never changes after opening). The branch's ticket-dispenser counter (<code>static</code>) is shared by everyone walking in. And the cash balance is locked inside the vault (<code>private</code>) — only approved teller actions (<code>deposit/withdraw</code>) can update it."
        },
        code: {
          filename: "EncapsulationDemo.java",
          source: `class BankAcct {
    private static long counter = 0;         // Shared across all accounts
    private final String accountNumber;      // Set once, never changed
    private long balance;                    // Hidden state — NO public setter!

    public BankAcct(long openingBalance) {
        this.accountNumber = String.format("AC%04d", ++counter);
        this.balance = Math.max(0, openingBalance);
    }

    public String getAccountNumber() { return accountNumber; }
    public long getBalance() { return balance; }
    public static long getTotalAccounts() { return counter; }

    public void deposit(long amt) { if (amt > 0) balance += amt; }
    public boolean withdraw(long amt) {
        if (amt > 0 && amt <= balance) { balance -= amt; return true; }
        return false;
    }
}

public class EncapsulationDemo {
    public static void main(String[] args) {
        BankAcct a1 = new BankAcct(5000);
        BankAcct a2 = new BankAcct(1000);
        a1.deposit(2000);
        System.out.println(a1.getAccountNumber() + ": " + a1.getBalance());
        System.out.println(a2.getAccountNumber() + ": " + a2.getBalance());
        System.out.println("Total accounts: " + BankAcct.getTotalAccounts());
    }
}`,
          output: `AC0001: 7000
AC0002: 1000
Total accounts: 2`
        },
        tables: [
          {
            caption: "3 Uses of the final Keyword (Class + Objects.pdf p. 24)",
            headers: ["Applied To", "Effect", "Common Example"],
            rows: [
              ["Variable", "Value/reference cannot be reassigned (constant)", "<code>final int MAX = 30;</code> / <code>final String accountNumber;</code>"],
              ["Method", "Stops method overriding in subclasses", "Critical security / invariant methods"],
              ["Class", "Stops inheritance (cannot be extended)", "<code>public final class String</code>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct Practical 2 viva Qs: <em>Why is <code>accountNumber</code> final? How do private fields + getters enforce encapsulation? Static vs instance ID counter?</em>"
          ],
          questions: [
            {
              type: "Short",
              q: "Explain the 3 uses of the final keyword in Java.",
              a: "1. <strong>final variable:</strong> Prevents reassigning the value (constant). 2. <strong>final method:</strong> Prevents subclasses from overriding it. 3. <strong>final class:</strong> Prevents other classes from extending (inheriting) it."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Why should Account NOT expose a public setBalance(long) method?",
            options: [
              "Setters run slower than constructors",
              "It breaks encapsulation by letting callers bypass deposit/withdraw rules",
              "long fields cannot have setters in Java",
              "final fields prohibit getters"
            ],
            answer: 1,
            explanation: "Without a public setter, balance can only change through validated deposit() and withdraw() methods."
          },
          {
            type: "MCQ",
            q: "Where can a blank final instance variable be initialized?",
            options: [
              "Only inside main()",
              "Inside every constructor of the class (or initializer block)",
              "Inside any static method",
              "Never — it is a compile error"
            ],
            answer: 1,
            explanation: "Every final field must be assigned exactly once: at declaration, in an instance initializer block, or in every constructor."
          }
        ]
      },
      {
        id: "u2-t6",
        title: "Nested & Inner Classes (All 4 Types)",
        tags: ["Inner Class", "Static Nested", "Method-Local", "Anonymous"],
        relatedPracticals: [3, 6],
        sourceRef: "Class + Objects.pdf (pp. 26–31) • Class Fundamentals.pdf (pp. 10–12)",
        explanation: [
          "Java lets you define a class inside another class (<strong>nested class</strong>) to logically group helper types, improve readability, and tighten encapsulation. Unlike top-level classes, nested classes can even be <code>private</code> or <code>protected</code>.",
          "Your lecture PDF covers all <strong>4 types of nested classes</strong>:",
          "1. <strong>Static Nested Class:</strong> Declared with <code>static</code> inside an outer class. Does NOT need an outer object to instantiate (<code>new Outer.Nested()</code>) and cannot directly access outer instance fields — e.g., <code>Customer.Address</code> in Practical 3!",
          "2. <strong>Member (Non-static) Inner Class:</strong> Needs an outer object (<code>outer.new Inner()</code>); can access ALL outer members, including <code>private</code> fields.",
          "3. <strong>Method-Local Inner Class:</strong> Defined inside a method/block; scope is restricted to that method.",
          "4. <strong>Anonymous Inner Class:</strong> Nameless one-shot class declared &amp; instantiated in one expression — commonly used to implement an interface or abstract class on the fly (e.g., <code>WithdrawRule</code> in Practical 6!)."
        ],
        keyPoints: [
          "Static nested class → <code>new Outer.Inner();</code> (no outer instance needed).",
          "Non-static inner class → <code>new Outer().new Inner();</code> (holds implicit link to outer object).",
          "Anonymous inner classes are heavily replaced by <strong>lambdas</strong> for functional interfaces since JDK 8, though both are tested in Practical 6!"
        ],
        analogy: {
          title: "Real-World Analogy — Car Engine & GPS Address Book",
          text: "A <strong>non-static inner class</strong> is like a car's engine sensor — meaningless without a specific car object and wired into all its private sensors. A <strong>static nested class</strong> like <code>Customer.Address</code> is like a standardized address label template that lives under the <code>Customer</code> namespace but stands cleanly on its own!"
        },
        code: {
          filename: "NestedClassesDemo.java",
          source: `abstract class Pizza { abstract void addToppings(); }

class Outer {
    private int secret = 42;

    static class StaticNested {
        void greet() { System.out.println("Hello from static nested class"); }
    }

    class MemberInner {
        void reveal() { System.out.println("Outer secret = " + secret); }
    }

    void methodWithLocal() {
        class LocalHelper {
            void ping() { System.out.println("Local class sees " + secret); }
        }
        new LocalHelper().ping();
    }
}

public class NestedClassesDemo {
    public static void main(String[] args) {
        new Outer.StaticNested().greet();
        Outer o = new Outer();
        o.new MemberInner().reveal();
        o.methodWithLocal();

        Pizza p = new Pizza() {
            void addToppings() { System.out.println("I am enjoying Pizza"); }
        };
        p.addToppings();
    }
}`,
          output: `Hello from static nested class
Outer secret = 42
Local class sees 42
I am enjoying Pizza`
        },
        tables: [
          {
            caption: "Static Nested Class vs Non-Static Inner Class",
            headers: ["Feature", "Static Nested Class", "Non-Static (Member) Inner Class"],
            rows: [
              ["Needs outer object?", "NO (<code>new Outer.Nested()</code>)", "YES (<code>outer.new Inner()</code>)"],
              ["Access outer private instance fields?", "NO (static members only)", "YES (all members incl. private)"],
              ["Holds implicit Outer.this ref?", "NO (lighter memory)", "YES"],
              ["MiniBank example", "<code>Customer.Address</code> (Practical 3)", "Helper bound to one Account instance"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct Practical 3 viva question: <em>&ldquo;What is the difference between a static nested class and an inner class?&rdquo;</em>",
            "Remember the exact anonymous inner class example from <code>Class + Objects.pdf</code> p. 30 (abstract <code>Pizza</code> + <code>addToppings()</code>)."
          ],
          questions: [
            {
              type: "Long",
              q: "Explain all four types of nested classes in Java with syntax.",
              a: "Describe (1) Static nested class (<code>static class</code>), (2) Non-static member inner class, (3) Method-local inner class (inside a method body), and (4) Anonymous inner class (no name, single instantiation extending a class or implementing an interface)."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "How do you instantiate a public static nested class Address inside Customer?",
            options: [
              "Customer.Address a = new Customer.Address();",
              "Customer.Address a = Customer.new Address();",
              "Address a = new Address(); (without import)",
              "You cannot instantiate a static nested class"
            ],
            answer: 0,
            explanation: "A static nested class requires no outer Customer object — instantiate with new Customer.Address()."
          },
          {
            type: "MCQ",
            q: "Which nested class type has no name and creates exactly one object at declaration time?",
            options: [
              "Static nested class",
              "Method-local inner class",
              "Anonymous inner class",
              "Member inner class"
            ],
            answer: 2,
            explanation: "An anonymous inner class declares and instantiates an unnamed subclass/implementation in one expression."
          }
        ]
      },
      {
        id: "u2-t7",
        title: "Garbage Collection, finalize() & System.arraycopy()",
        tags: ["Garbage Collection", "System.gc()", "finalize()", "arraycopy"],
        relatedPracticals: [2],
        sourceRef: "Class + Objects.pdf (pp. 32–36)",
        explanation: [
          "Unlike C (<code>free()</code>) and C++ (<code>delete</code>), Java manages Heap memory automatically through the <strong>Garbage Collector (GC)</strong> — a low-priority daemon thread that finds unreferenced objects and reclaims their memory.",
          "Your lecture PDF highlights the <strong>3 ways an object becomes unreferenced (eligible for GC)</strong>: (1) assigning <code>null</code> (<code>a = null;</code>), (2) reassigning the reference to another object (<code>a2 = a1;</code>), and (3) creating an anonymous object (<code>new Employee();</code>).",
          "You can <em>request</em> GC with <code>System.gc()</code> (note: it is only a suggestion, NOT guaranteed!). Historically <code>Object.finalize()</code> ran right before collection (deprecated since JDK 9 — modern Java uses <strong>try-with-resources / AutoCloseable</strong> from Practical 8 instead). Also covered in this chapter: <code>System.arraycopy(src, srcPos, dest, destPos, len)</code> for fast native array copying."
        ],
        keyPoints: [
          "<code>System.gc()</code> requests GC; the JVM decides when (or whether) to run it.",
          "<code>finalize()</code> is deprecated in JDK 9+ because its timing is unpredictable — use <code>try-with-resources</code> for closing files/resources!",
          "<code>System.arraycopy</code> throws <code>ArrayIndexOutOfBoundsException</code> if bounds overflow."
        ],
        analogy: {
          title: "Real-World Analogy — Automatic Recycling Crew",
          text: "Garbage Collection is like a campus janitor who picks up trays nobody is holding anymore. Calling <code>System.gc()</code> is like politely asking the janitor to pass by — they'll do it when convenient, not instantly on command!"
        },
        code: {
          filename: "GCDemoAndArrayCopy.java",
          source: `import java.util.Arrays;

public class GCDemoAndArrayCopy {
    public static void main(String[] args) {
        // 3 ways to make objects eligible for GC:
        Object o1 = new Object();
        o1 = null;                 // 1. Nulling reference
        Object a = new Object();
        Object b = new Object();
        b = a;                     // 2. Reassigning reference (old b eligible)
        new Object();              // 3. Anonymous object

        System.gc();               // Hint only — not guaranteed

        // Fast native array copy:
        int[] src = {10, 20, 30, 40, 50};
        int[] dest = new int[3];
        System.arraycopy(src, 1, dest, 0, 3);
        System.out.println("Copied slice: " + Arrays.toString(dest));
    }
}`,
          output: `Copied slice: [20, 30, 40]`
        },
        tables: [
          {
            caption: "System.arraycopy() Parameters",
            headers: ["Parameter", "Meaning"],
            rows: [
              ["source_arr", "Source array to copy from"],
              ["sourcePos", "Starting index in source array"],
              ["dest_arr", "Destination array to copy into"],
              ["destPos", "Starting index in destination array"],
              ["len", "Total number of elements to copy"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Remember the 3 ways an object becomes eligible for GC (p. 36): <code>null</code>, reassign reference, anonymous object.",
            "Mention that <code>finalize()</code> is deprecated since JDK 9 and replaced by <code>AutoCloseable</code> / <code>try-with-resources</code>."
          ],
          questions: [
            {
              type: "Short",
              q: "How can an object be made unreferenced in Java? Does System.gc() guarantee immediate collection?",
              a: "By setting its reference to <code>null</code>, reassigning the reference to another object, or creating an anonymous object. <code>System.gc()</code> is only a <strong>hint</strong> to the JVM — it does not guarantee immediate garbage collection."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "What does System.arraycopy(new int[]{1,2,3,4,5}, 2, dest, 0, 2) copy into dest?",
            options: ["[1, 2]", "[2, 3]", "[3, 4]", "[4, 5]"],
            answer: 2,
            explanation: "Starting at index 2 (value 3), copying 2 elements gives [3, 4]."
          },
          {
            type: "MCQ",
            q: "Which thread type runs Java's Garbage Collector?",
            options: ["User main thread", "Daemon thread", "UI thread", "Static thread"],
            answer: 1,
            explanation: "The Garbage Collector is a background daemon thread managed by the JVM (also highlighted in MultiThreading.pdf p. 8)."
          }
        ]
      }
    ]
  },

  /* ===================================================================
     UNIT 3: Arrays, Strings & The Object Class
     =================================================================== */
  {
    id: "u3",
    number: 3,
    title: "Arrays, Strings & The Object Class",
    shortTitle: "Arrays, Strings & Object",
    sourceFiles: [
      "Arrays_ String.pdf",
      "Final_Updated Mayuri prepared by Minal Java Strings.pdf",
      "Introduction of Java.pdf",
      "CEUE203 Practicals 3 & 4"
    ],
    summary:
      "1D/2D & ragged arrays, java.util.Arrays, immutable String & String Constant Pool, StringBuffer vs StringBuilder, StringTokenizer & Regex validation, and Object class contract.",
    topics: [
      {
        id: "u3-t1",
        title: "Single & Multi-Dimensional Arrays (and for-each Loop)",
        tags: ["1D Array", "2D Array", "for-each", "NegativeArraySize"],
        relatedPracticals: [2, 3],
        sourceRef: "Arrays_ String.pdf (pp. 2–15) • Introduction of Java.pdf (pp. 36–43)",
        explanation: [
          "An <strong>array</strong> is a fixed-size, contiguous collection of homogeneous elements stored on the Heap. Creating one follows 3 steps: <strong>Declaration</strong> (<code>int[] marks;</code> — size NOT allowed here!), <strong>Creation</strong> (<code>marks = new int[3];</code> — size mandatory here!), and <strong>Initialization</strong>.",
          "Watch the subtle multi-variable declaration trap from <code>Arrays_ String.pdf</code> p. 8: in <code>int[] marks, pct;</code> BOTH are 1D arrays; in <code>int marks[], pct;</code> only <code>marks</code> is an array and <code>pct</code> is a plain <code>int</code>!",
          "Java arrays are checked at runtime: <code>new int[0]</code> is completely legal, while <code>new int[-4]</code> <em>compiles cleanly</em> but throws <strong><code>NegativeArraySizeException</code></strong> at runtime. Use the enhanced <strong><code>for-each</code> loop</strong> (<code>for (int m : marks)</code>) for clean read-only iteration."
        ],
        keyPoints: [
          "Invalid declarations: <code>int marks[4];</code> (size in declaration), <code>int[][] r = new int[2];</code> (type mismatch), <code>int[] x = new int[];</code> (missing size).",
          "Valid 2D declarations: <code>int[][] y = new int[3][];</code> (rows allocated, columns deferred), <code>int[][] n = {{1,2},{2,3},};</code> (trailing comma is legal!).",
          "Arrays have a final field <code>arr.length</code> (NOT a method <code>length()</code> like <code>String</code>!)."
        ],
        analogy: {
          title: "Real-World Analogy — Egg Carton",
          text: "An array is an egg carton: every slot holds the exact same type (eggs), slots are numbered starting from <code>0</code>, and once manufactured with 6 slots you cannot snap on a 7th slot (for dynamic size, use <code>ArrayList</code> from Unit 7)."
        },
        code: {
          filename: "ArrayTempDemo.java",
          source: `public class ArrayTempDemo {
    public static void main(String[] args) {
        double[] temps = {34.5, 29.0, 41.2, 31.8, 37.0};

        double min = temps[0], max = temps[0];
        for (double t : temps) { // enhanced for-each loop
            if (t < min) min = t;
            if (t > max) max = t;
        }
        System.out.println("Min temp = " + min + ", Max temp = " + max);

        // Zero-length array is legal; negative size fails at runtime!
        int[] empty = new int[0];
        System.out.println("Empty length = " + empty.length);
    }
}`,
          output: `Min temp = 29.0, Max temp = 41.2
Empty length = 0`
        },
        tables: [
          {
            caption: "Valid vs Invalid Array Statements (Arrays_ String.pdf p. 15)",
            headers: ["Statement", "Valid?", "Reason"],
            rows: [
              ["<code>int[][] r = new int[2];</code>", "NO", "LHS expects int[][], RHS creates int[]"],
              ["<code>int[] x = new int[];</code>", "NO", "Array dimension missing on creation"],
              ["<code>int[][] y = new int[3][];</code>", "YES", "Outer array size given; inner rows can be allocated later"],
              ["<code>int[][] z = {{1, 2}};</code>", "YES", "1x2 2D array initializer"],
              ["<code>int[][] n = {{1, 2}, {2, 3}, };</code>", "YES", "Trailing comma in array initializer is allowed"],
              ["<code>int[] a = new int[-4];</code>", "Compiles, Runtime Error", "Throws <code>NegativeArraySizeException</code>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Know the tricky declaration question from p. 8: <code>int[] a, b[];</code> makes <code>a</code> a 1D array and <code>b</code> a 2D array!",
            "Compare <code>for</code> vs <code>for-each</code>: use classic <code>for</code> when you need indices or want to replace array elements."
          ],
          questions: [
            {
              type: "Short",
              q: "What is the difference between arr.length and str.length()?",
              a: "<code>arr.length</code> is a final <strong>field/property</strong> of an array object giving its capacity. <code>str.length()</code> is a <strong>method</strong> of the <code>String</code> class returning the number of characters."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "What happens when `int[] a = new int[-4];` is compiled and executed?",
            options: [
              "Compile-time error",
              "Creates an array of size 0",
              "Compiles fine, throws NegativeArraySizeException at runtime",
              "Throws ArrayIndexOutOfBoundsException"
            ],
            answer: 2,
            explanation: "Array size is evaluated at runtime; negative size throws NegativeArraySizeException."
          },
          {
            type: "MCQ",
            q: "In `int[] marks, pct[];`, what are the types of marks and pct?",
            options: [
              "Both 1D int arrays",
              "marks is 1D, pct is 2D",
              "marks is int, pct is 1D",
              "Compile error"
            ],
            answer: 1,
            explanation: "The [] before marks applies to both variables, and the extra [] after pct adds a second dimension to pct."
          }
        ]
      },
      {
        id: "u3-t2",
        title: "Ragged (Jagged) Arrays & java.util.Arrays Utility",
        tags: ["Ragged Array", "Jagged Array", "Arrays class"],
        relatedPracticals: [2],
        sourceRef: "Arrays_ String.pdf (pp. 16–17) • History PDF (pp. 68–71)",
        explanation: [
          "In Java, a 2D array is really an <strong>array of 1D arrays</strong>. That means each row can have a <em>different length</em> — called a <strong>ragged array</strong> (or <strong>jagged array</strong>). For instance, the triangle array from your PDF has row lengths 5, 4, 3, 2, 1.",
          "The helper class <code>java.util.Arrays</code> provides static utility methods so you never have to write boilerplate loops for printing, sorting, filling, or comparing arrays."
        ],
        keyPoints: [
          "Use <code>Arrays.toString(arr)</code> for 1D arrays and <code>Arrays.deepToString(matrix)</code> for 2D/ragged arrays.",
          "Use <code>Arrays.equals()</code> for 1D equality and <code>Arrays.deepEquals()</code> for nested/2D arrays."
        ],
        analogy: {
          title: "Real-World Analogy — Staircase Shelves",
          text: "A normal 2D array is a rectangular bookshelf where every shelf holds 5 books. A ragged array is a staircase bookshelf — row 0 holds 5, row 1 holds 4, row 2 holds 3, saving unused empty space!"
        },
        code: {
          filename: "RaggedAndArraysDemo.java",
          source: `import java.util.Arrays;

public class RaggedAndArraysDemo {
    public static void main(String[] args) {
        int[][] tri = new int[5][];
        for (int r = 0; r < tri.length; r++) {
            tri[r] = new int[5 - r];          // 5, 4, 3, 2, 1
            Arrays.fill(tri[r], r + 1);
        }
        System.out.println("Ragged: " + Arrays.deepToString(tri));

        int[] nums = {42, 7, 19, 3};
        Arrays.sort(nums);
        System.out.println("Sorted: " + Arrays.toString(nums));
    }
}`,
          output: `Ragged: [[1, 1, 1, 1, 1], [2, 2, 2, 2], [3, 3, 3], [4, 4], [5]]
Sorted: [3, 7, 19, 42]`
        },
        tables: [
          {
            caption: "Essential java.util.Arrays Methods (from History PDF p. 71)",
            headers: ["Method", "Purpose"],
            rows: [
              ["<code>Arrays.toString(a)</code>", "Readable string for 1D array"],
              ["<code>Arrays.deepToString(a)</code>", "Readable string for 2D / ragged arrays"],
              ["<code>Arrays.sort(a)</code>", "Sorts elements in ascending order in place"],
              ["<code>Arrays.fill(a, val)</code>", "Assigns val to every slot"],
              ["<code>Arrays.equals(a, b)</code>", "Compares 1D contents element-by-element"],
              ["<code>Arrays.deepEquals(a, b)</code>", "Compares nested/2D arrays recursively"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Know why <code>System.out.println(arr)</code> prints gibberish like <code>[I@1b6d3586</code> — arrays don't override <code>toString()</code>; use <code>Arrays.toString()</code>."
          ],
          questions: [
            {
              type: "Short",
              q: "What is a ragged (jagged) array? Show how to create one with row lengths 3, 1, 2.",
              a: "A 2D array whose rows have different lengths. Syntax: <code>int[][] r = new int[3][]; r[0] = new int[3]; r[1] = new int[1]; r[2] = new int[2];</code>"
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which Arrays method prints a 2D ragged array cleanly?",
            options: ["Arrays.toString()", "Arrays.deepToString()", "Arrays.print()", "Arrays.format()"],
            answer: 1,
            explanation: "Arrays.toString() only prints inner array memory hashes for 2D arrays; deepToString() recursively formats nested arrays."
          },
          {
            type: "MCQ",
            q: "In `int[][] t = new int[3][];`, what is t[0] right after that line?",
            options: ["An array of 0 ints", "null", "0", "Compile error"],
            answer: 1,
            explanation: "Only the outer row-reference array is allocated; each row slot starts as null until initialized."
          }
        ]
      },
      {
        id: "u3-t3",
        title: "String Class, Immutability, Constant Pool & Core Methods",
        tags: ["String", "Immutable", "String Pool", "equals vs =="],
        relatedPracticals: [4],
        sourceRef: "Final_Updated Mayuri prepared by Minal Java Strings.pdf (pp. 72–91) • Arrays_ String.pdf (pp. 18–19)",
        explanation: [
          "<code>String</code> is a <strong>final class</strong> in <code>java.lang</code> implementing <code>CharSequence</code>, <code>Serializable</code>, and <code>Comparable</code>. Critically, <strong>Java Strings are IMMUTABLE</strong>: methods like <code>concat()</code>, <code>toUpperCase()</code>, or <code>trim()</code> never modify the original — they return a brand-new <code>String</code>!",
          "There are two ways to create Strings: (1) <strong>String literal</strong> (<code>String s = \"Welcome\";</code>) stored inside the <strong>String Constant Pool</strong> (reused if already present — saves memory!), and (2) <strong><code>new String(\"Welcome\")</code></strong> which always allocates a fresh object on the Heap.",
          "<strong>Golden Rule:</strong> Never compare String contents with <code>==</code>! <code>==</code> checks whether two references point to the <em>same memory address</em>; <code>.equals()</code> compares the actual characters."
        ],
        keyPoints: [
          "For <code>String s1 = new String(\"abc\"); String s2 = \"abc\"; String s3 = \"abc\";</code> → <code>s2 == s3</code> is <strong>true</strong> (same pool literal), while <code>s1 == s2</code> is <strong>false</strong>, and <code>s1.equals(s2)</code> is <strong>true</strong>.",
          "Key methods: <code>substring(start, end)</code> (end exclusive!), <code>split(regex, limit)</code>, <code>trim()</code>, <code>toUpperCase()</code>, <code>toLowerCase()</code>, <code>compareTo()</code>, <code>equalsIgnoreCase()</code>, <code>toCharArray()</code>, <code>Integer.parseInt()</code>, <code>Integer.valueOf()</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Library Reference Book vs Photocopy",
          text: "The String Constant Pool is like a library sharing ONE master copy of &ldquo;Welcome&rdquo; among every student who asks (saves paper!). Because multiple students share it, nobody is allowed to scribble in it (<strong>immutability</strong>) — if you want uppercase text, the library hands you a fresh modified photocopy!"
        },
        code: {
          filename: "StringPoolDemo.java",
          source: `public class StringPoolDemo {
    public static void main(String[] args) {
        String s1 = new String("abc");
        String s2 = "abc";
        String s3 = "abc";

        System.out.println("s2 == s3        : " + (s2 == s3));      // true (pool)
        System.out.println("s1 == s2        : " + (s1 == s2));      // false (heap vs pool)
        System.out.println("s1.equals(s2)   : " + s1.equals(s2));   // true (content)

        String line = "  DEPOSIT AC0001 500  ".trim();
        String[] parts = line.split(" ");
        long amount = Long.parseLong(parts[2]);
        System.out.println("Sub: " + line.substring(0, 7) + " | Amt: " + amount);
    }
}`,
          output: `s2 == s3        : true
s1 == s2        : false
s1.equals(s2)   : true
Sub: DEPOSIT | Amt: 500`
        },
        tables: [
          {
            caption: "String Literal vs new String(...)",
            headers: ["Feature", "String s = \"Welcome\";", "String s = new String(\"Welcome\");"],
            rows: [
              ["Storage", "String Constant Pool", "Heap (plus pool literal if not already pooled)"],
              ["Reuses existing?", "YES — saves memory", "NO — always allocates new Heap object"],
              ["s1 == s2 (same text)", "true", "false"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Explain WHY Java Strings are immutable: String Constant Pool safety, security (passwords/URLs/paths), thread-safety, and cached <code>hashCode()</code> for HashMap keys.",
            "Remember <code>substring(beginIndex, endIndex)</code> length is always <code>endIndex - beginIndex</code>."
          ],
          questions: [
            {
              type: "Short",
              q: "Differentiate between == operator and equals() method for Strings.",
              a: "<code>==</code> performs <strong>reference comparison</strong> (checks if both variables point to the same memory object). <code>equals()</code> performs <strong>content comparison</strong> (checks whether both Strings contain the exact same sequence of characters)."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What is printed?",
            code: `String s = "java";
s.toUpperCase();
System.out.println(s);`,
            options: ["JAVA", "java", "null", "Compile error"],
            answer: 1,
            explanation: "String is immutable! toUpperCase() returns a new String 'JAVA', which is discarded because we didn't reassign s."
          },
          {
            type: "MCQ",
            q: "What does \"CHARUSAT\".substring(2, 6) return?",
            options: ["\"ARUS\"", "\"ARUSA\"", "\"RUSAT\"", "\"HARU\""],
            answer: 0,
            explanation: "Index 2 is 'A' (inclusive) and index 6 is 'A' (exclusive): indices 2,3,4,5 → \"ARUS\"."
          }
        ]
      },
      {
        id: "u3-t4",
        title: "Mutable Strings: StringBuffer vs StringBuilder",
        tags: ["StringBuffer", "StringBuilder", "Capacity", "Thread-Safe"],
        relatedPracticals: [4],
        sourceRef: "Final_Updated Mayuri prepared by Minal Java Strings.pdf (pp. 92–102)",
        explanation: [
          "Because <code>String</code> is immutable, appending inside a loop creates thousands of temporary garbage objects. For frequent edits, Java gives two <strong>mutable</strong> classes in <code>java.lang</code>: <strong><code>StringBuffer</code></strong> and <strong><code>StringBuilder</code></strong>.",
          "<strong><code>StringBuffer</code></strong> has all its public methods <code>synchronized</code> — making it <strong>thread-safe</strong> when multiple threads edit the same buffer, but slightly slower due to lock overhead.",
          "<strong><code>StringBuilder</code></strong> (added in JDK 5) has the exact same API <em>without</em> synchronization — making it the fastest choice for single-threaded text assembly (used in Practical 4's <code>StatementFormatter</code> and <code>ChatFilter</code>!).",
          "<strong>Capacity growth formula:</strong> Default empty capacity is <strong>16</strong>. Calling <code>ensureCapacity(min)</code> grows via <code>(oldCapacity * 2) + 2</code> (or <code>min</code> if larger) — so from 16, calling <code>ensureCapacity(18)</code> gives <strong><code>16*2 + 2 = 34</code></strong> (exact slide p. 94–95 example!)."
        ],
        keyPoints: [
          "<code>new StringBuffer()</code> → capacity 16; <code>new StringBuffer(\"Java\")</code> → capacity 16 + 4 = 20; <code>new StringBuffer(21)</code> → capacity 21.",
          "Useful methods: <code>append()</code>, <code>insert()</code>, <code>replace()</code>, <code>delete()</code>, <code>reverse()</code>, <code>capacity()</code>, <code>ensureCapacity()</code>, <code>trimToSize()</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Whiteboard with Lock vs Personal Whiteboard",
          text: "<code>String</code> is carving text in stone (new slab for every edit). <code>StringBuffer</code> is a shared office whiteboard with a single marker (thread-safe, one writer at a time). <code>StringBuilder</code> is your private desk whiteboard — erase and rewrite freely at top speed!"
        },
        code: {
          filename: "StringCapacityDemo.java",
          source: `public class StringCapacityDemo {
    public static void main(String[] args) {
        StringBuffer sb = new StringBuffer();
        System.out.println("Initial capacity : " + sb.capacity()); // 16
        sb.ensureCapacity(18);
        System.out.println("After ensure(18) : " + sb.capacity()); // 34

        // Fast single-thread builder (Practical 4 StatementFormatter style)
        StringBuilder report = new StringBuilder();
        report.append("AC0001").append(" | ").append("Riya").append(" | Rs. 4000");
        System.out.println(report.toString());
        System.out.println("Reversed: " + new StringBuilder("JAVA").reverse());
    }
}`,
          output: `Initial capacity : 16
After ensure(18) : 34
AC0001 | Riya | Rs. 4000
Reversed: AVAJ`
        },
        tables: [
          {
            caption: "String vs StringBuffer vs StringBuilder (Slide p. 102)",
            headers: ["Aspect", "String", "StringBuffer", "StringBuilder"],
            rows: [
              ["Storage", "Heap + String Constant Pool", "Heap", "Heap"],
              ["Mutability", "Immutable", "Mutable", "Mutable"],
              ["Memory (frequent edits)", "Creates many objects", "Low (edits in place)", "Low (edits in place)"],
              ["Thread-Safe", "Safe (immutable)", "YES (synchronized)", "NO (unsynchronized)"],
              ["Performance", "Slow for repeated concat", "Fast (lock overhead)", "Fastest"],
              ["When to use", "Data rarely changes", "Multi-thread edits", "Single-thread edits"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Memorize the <strong>exact 6-row comparison table</strong> (slide p. 102) AND Practical 4's Viva Q1!",
            "Memorize the capacity formula: <code>newCapacity = oldCapacity * 2 + 2</code> (16 → 34)."
          ],
          questions: [
            {
              type: "Long",
              q: "Compare String, StringBuffer, and StringBuilder with examples and use cases.",
              a: "Include storage area, mutability, thread-safety, performance, memory usage, and ideal use cases in a neat table, plus a small code snippet showing <code>StringBuilder.append()</code>."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What does this print (from String PDF pp. 94–95)?",
            code: `StringBuffer str = new StringBuffer();
str.ensureCapacity(18);
System.out.println(str.capacity());`,
            options: ["16", "18", "32", "34"],
            answer: 3,
            explanation: "Default capacity is 16. Since 18 > 16, StringBuffer expands using (16 * 2) + 2 = 34."
          },
          {
            type: "MCQ",
            q: "Which mutable string class is preferred inside a single-threaded method for best speed?",
            options: ["String", "StringBuffer", "StringBuilder", "StringTokenizer"],
            answer: 2,
            explanation: "StringBuilder avoids synchronization locks, so it is faster than StringBuffer in single-threaded code."
          }
        ]
      },
      {
        id: "u3-t5",
        title: "StringTokenizer & Regular Expressions (Pattern / Matcher)",
        tags: ["StringTokenizer", "Regex", "Pattern", "Matcher", "Validation"],
        relatedPracticals: [4],
        sourceRef: "Strings PDF (pp. 103–107) • Introduction PDF (pp. 63–64) • CEUE203 Practical 4",
        explanation: [
          "<strong><code>java.util.StringTokenizer</code></strong> breaks a text string into discrete pieces called <strong>tokens</strong> using delimiters (default: whitespace). It implements <code>Enumeration</code> and uses <code>hasMoreTokens()</code> and <code>nextToken()</code> (or <code>nextToken(\",\")</code>).",
          "In modern Java (and <strong>Practical 4</strong>), you usually pair <code>String.split()</code> with <strong>Regular Expressions</strong> via <code>java.util.regex.Pattern</code> (compiled once for speed!) and <code>Matcher</code> to validate inputs like mobile numbers, emails, PAN, and IFSC at the program boundary."
        ],
        keyPoints: [
          "Regex anchors <code>^</code> (start) and <code>$</code> (end) ensure the <em>entire</em> string matches, not just a substring!",
          "Mobile regex <code>^[6-9][0-9]{9}$</code>: starts with 6–9, followed by exactly 9 more digits (total 10 digits).",
          "PAN regex: <code>^[A-Z]{5}[0-9]{4}[A-Z]$</code>. IFSC regex: <code>^[A-Z]{4}0[A-Z0-9]{6}$</code>.",
          "<code>String.split(\" \", 3)</code> limits splitting into at most 3 parts (used in Practical 4 ChatFilter!)."
        ],
        analogy: {
          title: "Real-World Analogy — Security Gate & Ticket Scanner",
          text: "<code>Pattern</code> is the reusable barcode template printed on the gate scanner. Each incoming string gets checked by a <code>Matcher</code> — if it doesn't match from start (<code>^</code>) to finish (<code>$</code>), the gate rejects it before bad data ever enters your bank system!"
        },
        code: {
          filename: "TokenizerAndRegex.java",
          source: `import java.util.StringTokenizer;
import java.util.regex.Pattern;

public class TokenizerAndRegex {
    private static final Pattern MOBILE = Pattern.compile("^[6-9][0-9]{9}$");

    public static void main(String[] args) {
        StringTokenizer st = new StringTokenizer("my,name,is,Java", ",");
        while (st.hasMoreTokens()) {
            System.out.print("[" + st.nextToken() + "] ");
        }
        System.out.println();

        System.out.println("9876543210 valid? " + MOBILE.matcher("9876543210").matches());
        System.out.println("12345 valid?      " + MOBILE.matcher("12345").matches());
    }
}`,
          output: `[my] [name] [is] [Java] 
9876543210 valid? true
12345 valid?      false`
        },
        tables: [
          {
            caption: "Common Regex Patterns for MiniBank (Practical 4)",
            headers: ["Field", "Pattern", "Matches Example"],
            rows: [
              ["Mobile (India)", "<code>^[6-9][0-9]{9}$</code>", "<code>9876543210</code>"],
              ["Email (basic)", "<code>^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$</code>", "<code>abc@xyz.com</code>"],
              ["PAN", "<code>^[A-Z]{5}[0-9]{4}[A-Z]$</code>", "<code>ABCDE1234F</code>"],
              ["IFSC", "<code>^[A-Z]{4}0[A-Z0-9]{6}$</code>", "<code>SBIN0001234</code>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Viva favorite (P4): Explain why <strong>anchors (<code>^</code> and <code>$</code>)</strong> matter and why we validate input at the boundary.",
            "Remember <code>matches()</code> checks the whole string; <code>find()</code> scans for substrings (used in TemplateFiller P4 Part A #3!)."
          ],
          questions: [
            {
              type: "Short",
              q: "What does the regular expression [6-9][0-9]{9} match?",
              a: "A 10-digit Indian mobile number whose first digit is 6, 7, 8, or 9 followed by exactly 9 digits (0–9). Adding anchors <code>^...$</code> guarantees no extra leading/trailing characters exist."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which StringTokenizer method checks if another token remains?",
            options: ["hasNext()", "hasMoreTokens()", "isEmpty()", "canSplit()"],
            answer: 1,
            explanation: "StringTokenizer uses hasMoreTokens() and nextToken() (while Iterator uses hasNext() / next())."
          },
          {
            type: "MCQ",
            q: "Which input matches ^[6-9][0-9]{9}$?",
            options: ["5876543210", "987654321", "9876543210", "98765432100"],
            answer: 2,
            explanation: "Must start with 6–9 and have 1 + 9 = 10 digits total."
          }
        ]
      },
      {
        id: "u3-t6",
        title: "The Object Class: toString, equals, hashCode & clone",
        tags: ["Object class", "toString", "equals/hashCode", "clone", "instanceof"],
        relatedPracticals: [3, 12],
        sourceRef: "Strings PDF (pp. 108–112) • Class + Objects.pdf (p. 35) • CEUE203 Practical 3",
        explanation: [
          "<code>java.lang.Object</code> is the <strong>cosmic superclass</strong> of every class in Java — even arrays! An <code>Object</code> reference can hold any object. It provides fundamental methods: <code>toString()</code>, <code>equals(Object)</code>, <code>hashCode()</code>, <code>clone()</code>, <code>getClass()</code>, <code>wait()</code>, <code>notify()</code>, and <code>notifyAll()</code>.",
          "By default, <code>toString()</code> prints ugly memory-like text (<code>Account@3fee733d</code>), and <code>equals()</code> behaves just like <code>==</code> (reference equality). Overriding them lets objects print cleanly and compare logically (e.g., two <code>Account</code> objects are equal when their <code>accountNumber</code> matches).",
          "<strong>The Golden <code>equals()</code> / <code>hashCode()</code> Contract:</strong> If <code>o1.equals(o2)</code> is <code>true</code>, then <code>o1.hashCode() == o2.hashCode()</code> <strong>MUST</strong> also be <code>true</code>! (The reverse is NOT required — hash collisions are legal.) Hashing collections like <code>HashSet</code> and <code>HashMap</code> break completely if you override only <code>equals()</code> without <code>hashCode()</code>."
        ],
        keyPoints: [
          "Use <code>Objects.hash(field1, field2)</code> to write clean, bug-free <code>hashCode()</code>.",
          "To support <code>clone()</code>, a class must implement the marker interface <code>Cloneable</code>, or JVM throws <code>CloneNotSupportedException</code>.",
          "Use <code>obj instanceof Account</code> to safely verify an object's runtime type before casting."
        ],
        analogy: {
          title: "Real-World Analogy — Library Shelf Code & Book Check",
          text: "Think of <code>hashCode()</code> as the <strong>shelf number</strong> and <code>equals()</code> as checking the book's exact ISBN inside that shelf. If two copies of the same book report different shelf numbers, the librarian (<code>HashMap</code>) looks on the wrong shelf and falsely says &ldquo;Book not found!&rdquo;"
        },
        code: {
          filename: "PointContractDemo.java",
          source: `import java.util.Objects;

class Point implements Cloneable {
    private final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public String toString() { return "(" + x + ", " + y + ")"; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Point other)) return false;
        return x == other.x && y == other.y;
    }

    @Override
    public int hashCode() { return Objects.hash(x, y); }

    @Override
    protected Object clone() throws CloneNotSupportedException {
        return super.clone();
    }
}

public class PointContractDemo {
    public static void main(String[] args) throws Exception {
        Point p1 = new Point(3, 4);
        Point p2 = (Point) p1.clone();
        System.out.println("p1 = " + p1 + ", p2 = " + p2);
        System.out.println("equals? " + p1.equals(p2));
        System.out.println("same hash? " + (p1.hashCode() == p2.hashCode()));
    }
}`,
          output: `p1 = (3, 4), p2 = (3, 4)
equals? true
same hash? true`
        },
        tables: [
          {
            caption: "Default Object Methods vs Overridden Behavior",
            headers: ["Method", "Default Behavior", "Why Override?"],
            rows: [
              ["<code>toString()</code>", "<code>ClassName@hexHash</code>", "Readable logging/printing like <code>AC0001 | Riya | 4000</code>"],
              ["<code>equals(Object)</code>", "<code>this == obj</code> (address)", "Logical equality by ID/fields"],
              ["<code>hashCode()</code>", "Derived from internal address", "Correct lookup in HashSet/HashMap"],
              ["<code>clone()</code>", "Shallow copy (if Cloneable)", "Duplicate object state cleanly"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct Practical 3 viva questions: <em>Why override equals() and hashCode() together? What does default Object.toString() return?</em>"
          ],
          questions: [
            {
              type: "Short",
              q: "If o1.hashCode() == o2.hashCode() is true, must o1.equals(o2) be true?",
              a: "<strong>No.</strong> Two unequal objects may share the same hash code (a hash collision). However, the reverse IS mandatory: if <code>o1.equals(o2)</code> is true, their <code>hashCode()</code> values MUST match."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "What happens if you call super.clone() without implementing Cloneable?",
            options: [
              "Returns null",
              "Throws CloneNotSupportedException",
              "Creates a deep copy automatically",
              "Compile error"
            ],
            answer: 1,
            explanation: "Cloneable is a marker interface; without it, Object.clone() throws CloneNotSupportedException."
          },
          {
            type: "MCQ",
            q: "Which statement correctly reflects the equals/hashCode contract?",
            options: [
              "o1.hashCode() == o2.hashCode() guarantees o1.equals(o2)",
              "o1.equals(o2) guarantees o1.hashCode() == o2.hashCode()",
              "hashCode() must always return 0",
              "equals() and hashCode() are unrelated"
            ],
            answer: 1,
            explanation: "Equal objects MUST produce identical hash codes so hash-based collections store and find them in the same bucket."
          }
        ]
      }
    ]
  }
);
