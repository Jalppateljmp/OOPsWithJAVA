/* =====================================================================
   Course Metadata & Quick Java OOP Cheatsheet Data
   Edit this file to update contact details or quick-reference sheets.
   ===================================================================== */
window.OOP_DATA = window.OOP_DATA || {};

window.OOP_DATA.meta = {
  appName: "OOPs With JAVA",
  courseCode: "CEUE203",
  courseTitle: "Object-Oriented Programming in Java",
  university: "CHARUSAT • CSPIT CE Dept",
  author: "26CE064 (Jalp)",
  email: "ragnoblade07@gmail.com",
  academicYear: "2026-27"
};

window.OOP_DATA.cheatsheetTabs = [
  {
    id: "pillars",
    label: "OOP Pillars",
    intro: "The four core pillars that turn procedural code into maintainable object-oriented systems — paired with the exact Java keywords used in your syllabus and MiniBank project.",
    pillars: [
      {
        title: "1. Encapsulation",
        desc: "Bundling data (fields) and behavior (methods) inside a single class while hiding internal state from direct outside modification.",
        syntax: "private long balance; + public getBalance()"
      },
      {
        title: "2. Inheritance",
        desc: "Deriving a specialized subclass from a general superclass (IS-A relationship) to reuse fields/methods and establish hierarchies.",
        syntax: "class SavingsAccount extends Account"
      },
      {
        title: "3. Polymorphism",
        desc: "One interface, multiple forms. Compile-time via overloading; run-time via overriding and dynamic method dispatch.",
        syntax: "Account a = new SavingsAccount(); a.interestRate();"
      },
      {
        title: "4. Abstraction",
        desc: "Showing only essential features and hiding implementation details via abstract classes (0–100%) or interfaces (100% pure contract).",
        syntax: "abstract class Account { abstract double interestRate(); }"
      }
    ],
    extraTables: [
      {
        caption: "Quick Keyword Reference",
        headers: ["Keyword", "Where Used", "Purpose"],
        rows: [
          ["static", "Field, method, block, nested class", "Belongs to the class itself; one shared copy in memory"],
          ["final", "Variable, method, class", "Constant value / stops overriding / stops inheritance"],
          ["abstract", "Class, method", "Cannot instantiate / no method body (must be overridden)"],
          ["extends", "Class → Class, Interface → Interface", "Single inheritance for classes; multiple for interfaces"],
          ["implements", "Class → Interface(s)", "Class agrees to fulfill interface contracts (supports multiple)"],
          ["instanceof", "Expression", "Tests object type at runtime; JDK 16+ pattern matching supported"],
          ["synchronized", "Method, block", "Locks monitor so only one thread runs critical section at a time"],
          ["transient", "Field", "Excludes field from Java object serialization"]
        ]
      }
    ]
  },
  {
    id: "access",
    label: "Access Modifiers",
    intro: "Exact visibility matrix from your CE Dept notes (Table 9-1 Class Member Access, Abstract.pdf & Package _ Access Specifier.pdf).",
    tables: [
      {
        caption: "Class Member Access Matrix (Private → Default → Protected → Public)",
        headers: ["Access Location", "private", "default (no modifier)", "protected", "public"],
        rows: [
          ["Same class", "YES", "YES", "YES", "YES"],
          ["Same package subclass", "NO", "YES", "YES", "YES"],
          ["Same package non-subclass", "NO", "YES", "YES", "YES"],
          ["Different package subclass", "NO", "NO", "YES", "YES"],
          ["Different package non-subclass", "NO", "NO", "NO", "YES"]
        ]
      }
    ],
    notes: [
      "Top-level classes can only be <code>public</code> or package-private (default) — never <code>private</code> or <code>protected</code>.",
      "Interface methods are implicitly <code>public abstract</code> (unless <code>default</code>, <code>static</code>, or <code>private</code> helper in JDK 8/9+).",
      "Interface fields are implicitly <code>public static final</code> constants.",
      "When overriding a method in a subclass, you <strong>cannot reduce visibility</strong> (e.g., <code>public</code> → <code>protected</code> is a compile error)."
    ]
  },
  {
    id: "this-super",
    label: "this vs super",
    intro: "Both are implicit reference variables usable only inside non-static (instance) methods and constructors — never inside static context.",
    tables: [
      {
        caption: "Comparison: this vs super",
        headers: ["Aspect", "this", "super"],
        rows: [
          ["Refers to", "Current class instance", "Immediate parent (superclass) instance"],
          ["Variable access", "<code>this.x</code> resolves shadowing between field and parameter", "<code>super.x</code> accesses parent field hidden by subclass field"],
          ["Method call", "<code>this.show()</code> invokes current class method", "<code>super.show()</code> invokes overridden parent method"],
          ["Constructor chaining", "<code>this(...)</code> calls another constructor in the SAME class", "<code>super(...)</code> calls immediate superclass constructor"],
          ["Position rule", "Must be the VERY FIRST statement in a constructor", "Must be the VERY FIRST statement in a constructor"],
          ["Together in same constructor?", "NO — you cannot use both <code>this()</code> and <code>super()</code> in the same constructor", "NO — if omitted, compiler inserts <code>super()</code> automatically"],
          ["In static method?", "Compile error (no current object)", "Compile error (no parent object)"]
        ]
      }
    ]
  },
  {
    id: "overload-override",
    label: "Overloading vs Overriding",
    intro: "The single most asked university exam and viva comparison in Java OOP.",
    tables: [
      {
        caption: "Method Overloading vs Method Overriding",
        headers: ["Feature", "Method Overloading", "Method Overriding"],
        rows: [
          ["Polymorphism type", "Compile-time (Static binding)", "Run-time (Dynamic method dispatch)"],
          ["Where defined", "Usually same class (or parent + child)", "Always in subclass extending superclass"],
          ["Method name", "Must be SAME", "Must be SAME"],
          ["Parameters", "MUST differ (count, type, or order)", "MUST be identical"],
          ["Return type", "Can differ, but alone is NOT enough", "Same or covariant subtype (JDK 5+)"],
          ["Access modifier", "No restriction", "Cannot be more restrictive than parent"],
          ["private / static / final", "Can be overloaded", "Cannot be overridden (static is hidden)"],
          ["Exceptions thrown", "No restriction", "Cannot throw broader checked exceptions"],
          ["@Override annotation", "Not used", "Strongly recommended (catches typos)"]
        ]
      }
    ]
  },
  {
    id: "quick-ref",
    label: "Strings, Exceptions & Collections",
    intro: "High-frequency comparisons for exams and MiniBank labs (Practicals 4, 8, 9–13).",
    tables: [
      {
        caption: "String vs StringBuffer vs StringBuilder",
        headers: ["Property", "String", "StringBuffer", "StringBuilder"],
        rows: [
          ["Storage", "String Constant Pool + Heap", "Heap", "Heap"],
          ["Mutability", "Immutable", "Mutable", "Mutable"],
          ["Thread-safe", "Yes (by immutability)", "Yes (synchronized methods)", "No (not synchronized)"],
          ["Performance", "Slow for repeated edits", "Medium", "Fastest"],
          ["Best use case", "Fixed text, keys, constants", "Shared text across threads", "Single-thread string building"]
        ]
      },
      {
        caption: "Abstract Class vs Interface (JDK 8/9+)",
        headers: ["Feature", "Abstract Class", "Interface"],
        rows: [
          ["Variables", "Any (final, non-final, static, instance)", "Only <code>public static final</code> constants"],
          ["Methods", "Abstract + concrete + constructors", "Abstract (implicit), plus <code>default</code>, <code>static</code>, <code>private</code>"],
          ["Multiple inheritance", "NO (extends 1 class)", "YES (implements multiple interfaces)"],
          ["Access modifiers", "private, default, protected, public", "public (private only for helper methods in JDK 9+)"],
          ["Keyword", "<code>extends</code>", "<code>implements</code>"]
        ]
      },
      {
        caption: "ArrayList vs Vector vs LinkedList",
        headers: ["Feature", "ArrayList", "Vector", "LinkedList"],
        rows: [
          ["Backing structure", "Dynamic array", "Dynamic array", "Doubly linked list"],
          ["Growth rate", "+50% of current capacity", "+100% (doubles, or custom increment)", "Allocates node per element"],
          ["Thread-safe", "No", "Yes (synchronized)", "No"],
          ["Fast operation", "Random access O(1)", "Thread-safe access", "Frequent insert/delete at ends"]
        ]
      }
    ]
  },
  {
    id: "lifecycle",
    label: "Object & Threads",
    intro: "Quick map of Object class methods, Thread states, and Exception hierarchy.",
    tables: [
      {
        caption: "Key java.lang.Object Methods",
        headers: ["Method", "Purpose"],
        rows: [
          ["toString()", "Readable text form (default: ClassName@hexHash)"],
          ["equals(Object)", "Logical equality (default: == reference check)"],
          ["hashCode()", "Integer bucket hash (MUST agree with equals!)"],
          ["clone()", "Creates shallow copy (requires Cloneable)"],
          ["wait() / notify() / notifyAll()", "Inter-thread monitor coordination (synchronized block only)"],
          ["getClass()", "Returns runtime Class&lt;?&gt; metadata object"]
        ]
      },
      {
        caption: "Thread Life Cycle States (JDK Thread.State)",
        headers: ["State", "Trigger"],
        rows: [
          ["NEW", "<code>new Thread(...)</code> created; <code>start()</code> not called yet"],
          ["RUNNABLE", "<code>start()</code> called; ready or executing on CPU"],
          ["BLOCKED", "Waiting to acquire a <code>synchronized</code> monitor lock"],
          ["WAITING", "Waiting indefinitely via <code>wait()</code> or <code>join()</code>"],
          ["TIMED_WAITING", "<code>sleep(ms)</code>, <code>wait(ms)</code>, or <code>join(ms)</code>"],
          ["TERMINATED", "<code>run()</code> completed or exited with uncaught exception"]
        ]
      }
    ],
    notes: [
      "Always call <code>t.start()</code> (creates a new call stack). Calling <code>t.run()</code> directly runs synchronously on the current thread!",
      "<code>sleep()</code> does <strong>NOT</strong> release held locks; <code>wait()</code> <strong>DOES</strong> release the monitor lock.",
      "<code>Throwable</code> splits into <code>Error</code> (serious JVM issues — don't catch) and <code>Exception</code> (checked + unchecked <code>RuntimeException</code>)."
    ]
  }
];
