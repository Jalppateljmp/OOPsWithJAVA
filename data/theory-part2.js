/* =====================================================================
   Theory Content — Part 2: Units 4 & 5
   Strictly populated from attached CHARUSAT CSPIT CE Dept OOPs notes:
   - Object_Oriented_Thinking.pdf
   - Inheritance.pdf
   - Abstract.pdf
   - Package _ Access Specifier.pdf
   - Exception Handling.pdf
   - Ch10 Exception Handling.pdf (Herbert Schildt Ch. 10)
   - + DiamondProblem, Annotations & Reflection (CEUE203 Practicals 5–8)
   ===================================================================== */
window.OOP_DATA = window.OOP_DATA || {};
window.OOP_DATA.theoryUnits = window.OOP_DATA.theoryUnits || [];

window.OOP_DATA.theoryUnits.push(
  /* ===================================================================
     UNIT 4: Inheritance, Polymorphism, Abstraction, Packages & Annotations
     =================================================================== */
  {
    id: "u4",
    number: 4,
    title: "Inheritance, Polymorphism, Abstraction & Packages",
    shortTitle: "Inheritance, OOP & Packages",
    sourceFiles: [
      "Object_Oriented_Thinking.pdf",
      "Inheritance.pdf",
      "Abstract.pdf",
      "Package _ Access Specifier.pdf",
      "CEUE203 Practicals 5–7"
    ],
    summary:
      "IS-A inheritance & diamond problem, super & constructor chaining, overriding & covariant returns, dynamic dispatch & upcasting, abstract classes vs interfaces, lambdas, packages, access modifiers, and custom annotations with reflection.",
    topics: [
      {
        id: "u4-t1",
        title: "Inheritance (IS-A), Forms & Diamond Problem",
        tags: ["extends", "IS-A", "Member Access", "Diamond Problem"],
        relatedPracticals: [5, 6],
        sourceRef: "Inheritance.pdf (pp. 1–6) • Object_Oriented_Thinking.pdf (pp. 4–6) • Eclipse DiamondProblem",
        explanation: [
          "<strong>Inheritance</strong> lets a new specialized class (<strong>subclass</strong> / child) reuse and extend a general class (<strong>superclass</strong> / parent) using the <code>extends</code> keyword, modelling an <strong>IS-A relationship</strong> (e.g., <code>SavingsAccount IS-A Account</code>, <code>Student IS-A Person</code>).",
          "<strong>Important misconception from Object_Oriented_Thinking.pdf p. 6:</strong> A subclass is <em>NOT</em> a subset of its superclass — it typically holds <em>more</em> fields and methods than its parent! Also, <strong><code>private</code> fields in a superclass are NOT directly accessible</strong> inside a subclass (use <code>protected</code> or public getters/setters).",
          "Java supports <strong>Single</strong>, <strong>Multilevel</strong>, and <strong>Hierarchical</strong> inheritance for classes, but <strong>forbids multiple class inheritance</strong> (<code>class C extends A, B</code>) to avoid the <strong>Diamond Problem</strong> (ambiguous method/state inheritance when A and B share a common parent). Java solves hybrid/multiple inheritance safely via <strong>interfaces</strong>."
        ],
        keyPoints: [
          "Every class in Java implicitly extends <code>java.lang.Object</code> directly or indirectly.",
          "Class hierarchy exercise from <code>Inheritance.pdf</code> p. 3: <code>Account → SavingsAccount / CurrentAccount</code>; <code>Person → Student / Teacher → MathTeacher / ScienceTeacher</code>; <code>Peon</code>, <code>LabAssistant</code>, <code>HRPerson</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Smartphone Models",
          text: "A basic <code>Phone</code> blueprint handles calls and SMS. A <code>Smartphone extends Phone</code> inherits those essentials and adds camera, GPS, and apps — it is MORE specialized, not smaller! Java forbids inheriting from two different parent phone blueprints at once so two conflicting &ldquo;power button&rdquo; implementations never collide."
        },
        diagram: {
          caption: "Forms of Inheritance in Java",
          ascii: `Single:       A ──► B          Multilevel:  A ──► B ──► C
Hierarchical:      A           Multiple (via Interfaces ONLY):
                 ┌─┴─┐            Interface I1    Interface I2
                 B   C                  └──────┬───────┘
                                            class C`
        },
        code: {
          filename: "InheritanceForms.java",
          source: `class Person {
    private String name;
    Person(String name) { this.name = name; }
    public String getName() { return name; } // Subclass accesses private via getter
}

class Staff extends Person {
    Staff(String name) { super(name); }
    void work() { System.out.println(getName() + " works at CSPIT."); }
}

class Teacher extends Staff { // Multilevel: Person -> Staff -> Teacher
    private String subject;
    Teacher(String name, String subject) {
        super(name);
        this.subject = subject;
    }
    void teach() { System.out.println(getName() + " teaches " + subject); }
}

public class InheritanceForms {
    public static void main(String[] args) {
        Teacher t = new Teacher("Mayuri", "Java OOP");
        t.work();
        t.teach();
    }
}`,
          output: `Mayuri works at CSPIT.
Mayuri teaches Java OOP`
        },
        tables: [
          {
            caption: "Inheritance Support in Java",
            headers: ["Form", "Classes (extends)", "Interfaces (implements / extends)"],
            rows: [
              ["Single", "YES", "YES"],
              ["Multilevel", "YES", "YES"],
              ["Hierarchical", "YES", "YES"],
              ["Multiple", "NO (prevents Diamond Problem)", "YES (disambiguated with I1.super.m())"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Explain the <strong>Diamond Problem</strong> clearly when asked why Java does not support multiple inheritance of classes.",
            "Remember: <code>private</code> superclass members are NOT directly visible in a subclass!"
          ],
          questions: [
            {
              type: "Short",
              q: "Can a subclass directly access a private field of its superclass?",
              a: "<strong>No.</strong> Private members are accessible only inside their declaring class. A subclass must use inherited <code>public</code> or <code>protected</code> getters/setters."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which statement is TRUE about a Java subclass?",
            options: [
              "A subclass can extend up to two classes",
              "A subclass typically contains fewer members than its superclass",
              "A subclass cannot directly access private fields of its superclass",
              "Constructors are automatically inherited into subclasses"
            ],
            answer: 2,
            explanation: "Private fields remain hidden inside the superclass; subclasses interact with them via public/protected accessors."
          },
          {
            type: "MCQ",
            q: "How does Java solve the Diamond Problem when implementing two interfaces with the same default method?",
            options: [
              "It randomly picks the first interface",
              "The implementing class must override the method (and may call InterfaceName.super.method())",
              "It throws a runtime exception",
              "Interfaces cannot have default methods"
            ],
            answer: 1,
            explanation: "If two interfaces provide conflicting default methods, the compiler forces the class to override and explicitly resolve the conflict."
          }
        ]
      },
      {
        id: "u4-t2",
        title: "The super Keyword & Constructor Chaining Across Hierarchy",
        tags: ["super", "Constructor Chaining", "final constructor"],
        relatedPracticals: [5],
        sourceRef: "Inheritance.pdf (pp. 4, 21) • Object_Oriented_Thinking.pdf (pp. 8, 23–24)",
        explanation: [
          "The <strong><code>super</code></strong> keyword gives a subclass direct access to its <strong>immediate parent class</strong> in 3 exact ways (<code>Inheritance.pdf</code> p. 4 &amp; <code>Object_Oriented_Thinking.pdf</code> p. 8):",
          "1. <strong><code>super.variable</code></strong> — references an immediate parent field hidden by a same-named subclass field.",
          "2. <strong><code>super.method()</code></strong> — calls the parent's version of an overridden method.",
          "3. <strong><code>super(...)</code></strong> — invokes an immediate parent constructor (MUST be the very first statement in the subclass constructor!).",
          "If you don't write <code>super(...)</code> or <code>this(...)</code> explicitly, the Java compiler silently inserts a no-arg <strong><code>super()</code></strong> at line 1! That's why creating <code>new BB()</code> prints the parent <code>AA</code> constructor first, then <code>BB</code> (exact slide p. 23!)."
        ],
        keyPoints: [
          "<strong>Can we declare a constructor <code>final</code>?</strong> NO (<code>Inheritance.pdf</code> p. 21) — because constructors are never inherited, so they cannot be overridden.",
          "If the parent class has only parameterized constructors (no no-arg constructor), the subclass <strong>must</strong> explicitly call <code>super(args...)</code>!"
        ],
        analogy: {
          title: "Real-World Analogy — Building Floors Bottom-Up",
          text: "Before decorating the 2nd floor (subclass constructor), the ground floor foundation (superclass constructor) MUST be built first. That's why <code>super()</code> always executes before your subclass constructor body runs!"
        },
        code: {
          filename: "SuperAndChaining.java",
          source: `class AA {
    int rate = 4;
    AA() {
        System.out.println("Constructor of AA running");
    }
    void info() { System.out.println("Parent AA rate = " + rate); }
}

class BB extends AA {
    int rate = 7;
    BB() {
        // Compiler inserts super() automatically here!
        System.out.println("Constructor of BB running");
    }
    void showBoth() {
        super.info();
        System.out.println("super.rate=" + super.rate + ", this.rate=" + this.rate);
    }
}

public class SuperAndChaining {
    public static void main(String[] args) {
        new BB().showBoth();
    }
}`,
          output: `Constructor of AA running
Constructor of BB running
Parent AA rate = 4
super.rate=4, this.rate=7`
        },
        tables: [
          {
            caption: "3 Uses of super",
            headers: ["Syntax", "Purpose"],
            rows: [
              ["<code>super.field</code>", "Access hidden instance variable of immediate superclass"],
              ["<code>super.method()</code>", "Invoke overridden method of immediate superclass"],
              ["<code>super(args...)</code>", "Chain to superclass constructor (must be line 1)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Trace constructor order top-down (<code>Object → AA → BB → CC</code>) whenever a subclass object is created."
          ],
          questions: [
            {
              type: "Short",
              q: "Can we declare a constructor final in Java? Why?",
              a: "<strong>No.</strong> A constructor is never inherited by subclasses, so it can never be overridden — making <code>final</code> meaningless and illegal on constructors."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What order are constructors printed by `new BB();`?",
            code: `class AA { AA() { System.out.println("A"); } }
class BB extends AA { BB() { System.out.println("B"); } }`,
            options: ["B then A", "A then B", "Only B", "Compile error"],
            answer: 1,
            explanation: "Java implicitly inserts super() as line 1 of BB(), so AA's constructor always runs before BB's."
          },
          {
            type: "MCQ",
            q: "Can a constructor contain both this() and super()?",
            options: [
              "Yes, in either order",
              "Yes, super() first then this()",
              "No — both must be the very first statement",
              "Only in abstract classes"
            ],
            answer: 2,
            explanation: "Because only one statement can be line 1 of a constructor, you can invoke either this(...) OR super(...), never both."
          }
        ]
      },
      {
        id: "u4-t3",
        title: "Method Overriding, Covariant Return Types & Static Hiding",
        tags: ["Overriding", "Covariant Return", "@Override", "Method Hiding"],
        relatedPracticals: [3, 5, 7],
        sourceRef: "Inheritance.pdf (pp. 7–9) • Object_Oriented_Thinking.pdf (pp. 9–10, 16)",
        explanation: [
          "<strong>Method Overriding</strong> lets a subclass provide its own implementation of a method already declared in its superclass with the <strong>exact same name and parameter signature</strong>.",
          "<strong>Covariant Return Types (JDK 5+):</strong> Before JDK 5, overridden return types had to match identically (invariant). Since JDK 5, a subclass overriding a method returning a <em>non-primitive</em> type may narrow the return type to a <strong>subtype</strong> (e.g., parent returns <code>Base</code>, child returns <code>Derived</code>). Swapping them (parent returns <code>Derived</code>, child returns <code>Base</code>) will NOT compile!",
          "<strong>Static methods CANNOT be overridden!</strong> Because static methods bind to the <em>class</em> (compile-time) rather than the runtime object, declaring the same static method in a subclass is called <strong>method hiding</strong> — the version invoked depends on the reference type, not the object."
        ],
        keyPoints: [
          "Always place <strong><code>@Override</code></strong> above overridden methods (introduced in Practical 7!) so typos become instant compile errors.",
          "You cannot weaken access visibility when overriding (e.g., parent <code>public</code> → child <code>protected</code> fails to compile)."
        ],
        analogy: {
          title: "Real-World Analogy — Specialized Receipt Printer",
          text: "A general <code>Account</code> promises to return a <code>Document</code> when printing a statement. A <code>SavingsAccount</code> overrides it and promises specifically a <code>PdfDocument</code> (which IS-A <code>Document</code>) — that's a <strong>covariant return type</strong>! Callers get a more specific object without ugly casting."
        },
        code: {
          filename: "CovariantDemo.java",
          source: `class Base {}
class Derived extends Base {}

class Parent {
    Base fun() {
        System.out.println("Base fun() called..");
        return new Base();
    }
    static void greet() { System.out.println("Parent static greet"); }
}

class Child extends Parent {
    @Override
    Derived fun() { // Covariant return: Derived is a subtype of Base!
        System.out.println("Derived fun() called..");
        return new Derived();
    }
    static void greet() { System.out.println("Child static greet (hiding!)"); }
}

public class CovariantDemo {
    public static void main(String[] args) {
        Parent ref = new Child();
        ref.fun();    // Runtime object is Child -> Derived fun()
        ref.greet();  // Static binding on ref type Parent -> Parent static greet
    }
}`,
          output: `Derived fun() called..
Parent static greet`
        },
        tables: [
          {
            caption: "Overriding Rules Quick Check",
            headers: ["Rule", "Requirement"],
            rows: [
              ["Signature (name + params)", "Must be identical to parent"],
              ["Return type", "Same (primitives) or subtype/covariant (objects, JDK 5+)"],
              ["Visibility", "Same or MORE permissive (never narrower)"],
              ["static / final / private", "Cannot be overridden (static = method hiding)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Explain advantages of covariant return types (<code>Inheritance.pdf</code> p. 9): avoids casts, cleaner API, prevents <code>ClassCastException</code>.",
            "Remember the difference between <strong>method overriding</strong> (instance methods, dynamic binding) and <strong>method hiding</strong> (static methods, static binding)."
          ],
          questions: [
            {
              type: "Short",
              q: "Why can't static methods be overridden in Java?",
              a: "Static methods belong to the <strong>class</strong>, not an instance, and are resolved at <strong>compile time</strong> (static binding). Defining a static method with the same signature in a subclass only <em>hides</em> the parent's method."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "Given `Parent ref = new Child();` where both define `static void hi()`, which runs?",
            options: ["Child.hi()", "Parent.hi()", "Both", "Compile error"],
            answer: 1,
            explanation: "Static methods use compile-time (static) binding based on reference type (Parent), not the runtime object (Child)."
          },
          {
            type: "MCQ",
            q: "For covariant return overriding, if Parent returns Object, which return type is ILLEGAL in Child?",
            options: ["String", "Integer", "Object", "int (primitive)"],
            answer: 3,
            explanation: "Covariant return types apply only to reference subtypes — primitives like int cannot substitute for Object."
          }
        ]
      },
      {
        id: "u4-t4",
        title: "Dynamic Method Dispatch, Upcasting, Downcasting & instanceof",
        tags: ["Dynamic Dispatch", "Upcasting", "Downcasting", "instanceof"],
        relatedPracticals: [5],
        sourceRef: "Object_Oriented_Thinking.pdf (pp. 13–22) • Inheritance.pdf (pp. 10–16)",
        explanation: [
          "<strong>Static binding</strong> happens at compile time (uses class/reference type — overloaded methods, static/private/final methods). <strong>Dynamic binding (Dynamic Method Dispatch)</strong> happens at runtime (uses the actual Heap object — overridden instance methods).",
          "<strong>Upcasting:</strong> Assigning a child object to a parent reference — e.g., <code>Machine m = new Camera();</code> or <code>Bicycle mb = new MountainBike(...);</code>. It is always safe and implicit! Calling <code>m.start()</code> runs <code>Camera</code>'s overridden version (dynamic dispatch), <strong>but <code>m.snap()</code> fails to compile</strong> because the compiler only exposes members known to <code>Machine</code>!",
          "<strong>Downcasting &amp; <code>instanceof</code>:</strong> Converting a parent ref back to a child ref (<code>Camera c = (Camera) m;</code>) unlocks subclass-specific methods — always guard it with <strong><code>instanceof</code></strong> (or JDK 16+ pattern matching <code>if (a instanceof SavingsAccount sa)</code>) to prevent <code>ClassCastException</code>!"
        ],
        keyPoints: [
          "All <code>Camera</code> objects ARE <code>Machine</code> objects, but NOT all <code>Machine</code> objects are <code>Camera</code> objects!",
          "<code>Parent p = new Parent(); (Child) p</code> compiles fine, then crashes with <strong><code>ClassCastException</code></strong> at runtime."
        ],
        analogy: {
          title: "Real-World Analogy — Universal TV Remote",
          text: "Holding a <code>Camera</code> via a <code>Machine</code> remote lets you press the shared <code>start()</code> button — and the camera starts its own way! You just can't press a <code>snap()</code> button because the generic <code>Machine</code> remote doesn't have one."
        },
        code: {
          filename: "UpcastDispatchDemo.java",
          source: `class Machine {
    void start() { System.out.println("Machine Started"); }
}

class Camera extends Machine {
    @Override
    void start() { System.out.println("Camera Started"); }
    void snap()  { System.out.println("Photo taken"); }
}

public class UpcastDispatchDemo {
    public static void main(String[] args) {
        Machine m = new Camera();   // Upcasting (implicit)
        m.start();                  // Dynamic dispatch -> "Camera Started"
        // m.snap();                // Compile error! Not in Machine

        // JDK 16+ pattern matching instanceof (used in Practical 5!)
        if (m instanceof Camera cam) {
            cam.snap();             // Safe downcast!
        }
    }
}`,
          output: `Camera Started
Photo taken`
        },
        tables: [
          {
            caption: "Static Binding vs Dynamic Binding",
            headers: ["Feature", "Static Binding", "Dynamic Binding"],
            rows: [
              ["When resolved", "Compile time", "Run time"],
              ["Resolved using", "Reference variable type (Class)", "Actual Object instance"],
              ["Applies to", "Overloading, static, private, final", "Overridden instance methods"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Classic slide example (<code>Object_Oriented_Thinking.pdf</code> pp. 19–20): <code>Machine m1 = new Camera(); m1.start(); m1.snap();</code> — know both the runtime output AND why <code>m1.snap()</code> fails to compile!"
          ],
          questions: [
            {
              type: "Short",
              q: "What is dynamic method dispatch? Why does Java need instanceof before downcasting?",
              a: "Dynamic method dispatch resolves calls to overridden methods at runtime based on the actual object type rather than the reference type. Checking with <code>instanceof</code> prevents <code>ClassCastException</code> if the parent reference does not actually point to that subtype."
            }
          ]
        },
        quiz: [
          {
            type: "Predict Output",
            q: "What happens with `Machine m = new Camera(); m.snap();` (snap exists only in Camera)?",
            options: [
              "Prints Photo taken",
              "Prints nothing",
              "Compile-time error: cannot find symbol snap() on Machine",
              "Throws ClassCastException"
            ],
            answer: 2,
            explanation: "A superclass reference can only access members declared in the superclass (Object_Oriented_Thinking.pdf p. 20)."
          },
          {
            type: "MCQ",
            q: "Which operator safely checks an object's runtime type before casting?",
            options: ["typeof", "instanceof", "isType", "classof"],
            answer: 1,
            explanation: "instanceof tests runtime type membership and returns true/false; JDK 16+ also allows pattern binding."
          }
        ]
      },
      {
        id: "u4-t5",
        title: "Abstract Classes & Abstract Methods",
        tags: ["abstract", "Abstraction", "Partial Abstraction"],
        relatedPracticals: [5],
        sourceRef: "Abstract.pdf (pp. 1–5) • CEUE203 Practical 5",
        explanation: [
          "<strong>Abstraction</strong> hides implementation details and exposes only essential contracts. Your PDF states abstraction in Java is achieved in 2 ways: <strong>Abstract Class (0–100% abstraction)</strong> and <strong>Interface (100% contract)</strong>.",
          "An <strong>abstract method</strong> has a signature with NO body: <code>abstract double interestRate();</code>. Any class containing an abstract method MUST itself be declared <code>abstract</code> — though an abstract class can also contain concrete methods, fields, and constructors!",
          "You <strong>cannot instantiate</strong> an abstract class (<code>new Account()</code> is a compile error), because it may be incomplete. Any concrete subclass extending it MUST implement all inherited abstract methods — otherwise the subclass must also be declared <code>abstract</code>."
        ],
        keyPoints: [
          "Abstract classes CAN have constructors (called via <code>super(...)</code> from subclasses to initialize shared fields like <code>accountNumber</code> and <code>balance</code>!).",
          "Cannot combine <code>abstract</code> with <code>final</code> or <code>private</code> or <code>static</code> on a method (contradictory rules!)."
        ],
        analogy: {
          title: "Real-World Analogy — Unfinished Bank Account Template",
          text: "You can't open a generic &ldquo;Account&rdquo; at a bank — you must pick <em>Savings</em>, <em>Current</em>, or <em>Fixed Deposit</em>! <code>abstract class Account</code> defines shared parts (balance, owner) and leaves <code>interestRate()</code> blank for each concrete account type to fill in."
        },
        code: {
          filename: "AbstractAccountDemo.java",
          source: `abstract class BaseAccount {
    protected long balance;
    BaseAccount(long balance) { this.balance = balance; }
    abstract double interestRate(); // No body!
    double yearlyInterest() { return balance * interestRate() / 100.0; }
}

class Savings extends BaseAccount {
    Savings(long balance) { super(balance); }
    @Override double interestRate() { return 4.0; }
}

class FD extends BaseAccount {
    FD(long balance) { super(balance); }
    @Override double interestRate() { return 7.0; }
}

public class AbstractAccountDemo {
    public static void main(String[] args) {
        BaseAccount[] list = { new Savings(10000), new FD(10000) };
        for (BaseAccount a : list) {
            System.out.println("Rate: " + a.interestRate() + "% | Interest: " + a.yearlyInterest());
        }
    }
}`,
          output: `Rate: 4.0% | Interest: 400.0
Rate: 7.0% | Interest: 700.0`
        },
        tables: [
          {
            caption: "Abstract Class vs Concrete Class",
            headers: ["Feature", "Abstract Class", "Concrete Class"],
            rows: [
              ["Can be instantiated with new?", "NO", "YES"],
              ["Can contain abstract methods?", "YES (0 or more)", "NO"],
              ["Can have concrete methods &amp; constructors?", "YES", "YES"],
              ["Must subclass implement abstract methods?", "YES (unless subclass is also abstract)", "N/A"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "All 5 abstract method rules from <code>Abstract.pdf</code> pp. 4–5 are classic short-answer points!"
          ],
          questions: [
            {
              type: "Short",
              q: "Can an abstract class have a constructor if we cannot create its object?",
              a: "<strong>Yes.</strong> Although you cannot call <code>new AbstractClass()</code> directly, its constructor runs via <code>super(...)</code> when a concrete subclass is instantiated, initializing inherited fields."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which combination of modifiers is ILLEGAL on a Java method?",
            options: ["public abstract", "protected abstract", "abstract final", "public synchronized"],
            answer: 2,
            explanation: "abstract requires subclasses to override the method, while final forbids overriding — a direct contradiction."
          },
          {
            type: "MCQ",
            q: "What happens if a regular class extends an abstract class without implementing all its abstract methods?",
            options: [
              "Missing methods return null/0",
              "Compile-time error unless the subclass is also declared abstract",
              "Runtime AbstractMethodError on startup",
              "Runs normally"
            ],
            answer: 1,
            explanation: "A concrete subclass must implement every abstract method inherited from its abstract parent."
          }
        ]
      },
      {
        id: "u4-t6",
        title: "Interfaces, Default/Static/Private Methods, Functional & Marker Interfaces",
        tags: ["interface", "default", "Lambda", "@FunctionalInterface", "Marker"],
        relatedPracticals: [6, 7],
        sourceRef: "Abstract.pdf (pp. 6–9) • CEUE203 Practical 6",
        explanation: [
          "An <strong>interface</strong> defines a pure capability contract — achieving abstraction, <strong>multiple inheritance</strong>, and <strong>loose coupling</strong>. By default, every field in an interface is <strong><code>public static final</code></strong>, and every method is <strong><code>public abstract</code></strong>.",
          "<strong>JDK Evolution (Abstract.pdf p. 7):</strong> Up to <strong>JDK 7</strong>, interfaces could contain only abstract methods. <strong>JDK 8</strong> added <strong><code>default</code></strong> concrete methods (with body — lets you add features without breaking old classes!) and <strong><code>static</code></strong> methods. <strong>JDK 9</strong> added <strong><code>private</code></strong> helper methods to share code between default methods.",
          "<strong>Special interfaces used in Practical 6:</strong> A <strong>Functional Interface</strong> (annotated <code>@FunctionalInterface</code>) has <em>exactly ONE abstract method</em> and can be implemented concisely with a <strong>lambda expression</strong> <code>(a, amt) -&gt; ...</code>! A <strong>Marker Interface</strong> (like <code>Premium</code>, <code>Serializable</code>, <code>Cloneable</code>) has <em>zero methods</em> and tags a class with metadata."
        ],
        keyPoints: [
          "A class <code>implements</code> one or more interfaces; an interface <code>extends</code> one or more interfaces.",
          "Interface methods implemented in a class must be declared <code>public</code> (otherwise compiler says &ldquo;attempting to assign weaker access privileges&rdquo;!)."
        ],
        analogy: {
          title: "Real-World Analogy — USB Port Standard",
          text: "A USB port is an <strong>interface</strong>: any keyboard, mouse, or flash drive that <code>implements USB</code> plugs right into your laptop (<strong>loose coupling</strong>). A <strong>marker interface</strong> like <code>Premium</code> is like a VIP wristband at an event — no buttons, just a tag the security gate checks with <code>instanceof</code>!"
        },
        code: {
          filename: "InterfaceLambdaDemo.java",
          source: `interface Switchable {
    void on();
    void off();
    default void toggle() { System.out.println("Toggling device..."); on(); }
}

@FunctionalInterface
interface GuardRule {
    boolean allow(String device, int hour);
}

interface Urgent {} // Marker interface (0 methods)

class Lamp implements Switchable, Urgent {
    public void on()  { System.out.println("Lamp ON"); }
    public void off() { System.out.println("Lamp OFF"); }
}

public class InterfaceLambdaDemo {
    public static void main(String[] args) {
        Switchable lamp = new Lamp();
        if (lamp instanceof Urgent) System.out.println("[URGENT device]");
        lamp.toggle();

        GuardRule nightRule = (device, hour) -> hour >= 6 && hour <= 23;
        System.out.println("Allow at 22:00? " + nightRule.allow("Lamp", 22));
    }
}`,
          output: `[URGENT device]
Toggling device...
Lamp ON
Allow at 22:00? true`
        },
        tables: [
          {
            caption: "Abstract Class vs Interface (Abstract.pdf p. 9 + JDK 8/9 Updates)",
            headers: ["Feature", "Abstract Class", "Interface"],
            rows: [
              ["Variables", "Any (instance, non-final, static)", "Implicitly <code>public static final</code> only"],
              ["Methods", "Abstract + concrete + constructors", "Abstract (implicit) + default/static (JDK 8) + private (JDK 9)"],
              ["Access modifiers", "public, protected, default, private", "Members are public (private only helper in JDK 9)"],
              ["Inheritance", "<code>extends</code> ONE class, implements many", "<code>extends</code> multiple interfaces"],
              ["Constructors", "YES", "NO"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Write BOTH similarities &amp; differences for <em>Abstract Class vs Interface</em> (exact slide p. 9).",
            "Mention JDK 7 / JDK 8 (<code>default</code>, <code>static</code>) / JDK 9 (<code>private</code>) evolution — teachers love this!"
          ],
          questions: [
            {
              type: "Short",
              q: "What is a functional interface and why are default methods useful?",
              a: "A <strong>functional interface</strong> has exactly one abstract method (e.g., <code>Runnable</code>, <code>WithdrawRule</code>), allowing it to be implemented using a concise <strong>lambda expression</strong>. <strong>Default methods</strong> let you add new behavior to an interface without breaking existing classes that already implement it."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "In which JDK version were default and static concrete methods introduced in interfaces?",
            options: ["JDK 5", "JDK 7", "JDK 8", "JDK 17"],
            answer: 2,
            explanation: "JDK 8 added default and static methods; JDK 9 added private helper methods (Abstract.pdf p. 7)."
          },
          {
            type: "MCQ",
            q: "What defines a marker interface (like Serializable, Cloneable, or Premium)?",
            options: [
              "Contains only static methods",
              "Contains zero methods and zero fields",
              "Must be declared abstract final",
              "Can only be used with lambdas"
            ],
            answer: 1,
            explanation: "A marker interface is an empty interface used purely to tag classes for runtime/framework checks."
          }
        ]
      },
      {
        id: "u4-t7",
        title: "Packages, Static Import, Access Modifiers, JAR & PATH vs CLASSPATH",
        tags: ["package", "static import", "Access Modifiers", "PATH vs CLASSPATH", "JAR"],
        relatedPracticals: [6, 14],
        sourceRef: "Abstract.pdf (pp. 10–19) • Package _ Access Specifier.pdf (pp. 1–6)",
        explanation: [
          "A <strong>package</strong> groups related classes, interfaces, and sub-packages (like <code>model</code>, <code>util</code>, <code>service</code> in MiniBank). It provides (1) easy maintenance, (2) access protection, and (3) prevents naming collisions. The <code>package</code> statement must be the <strong>very first line</strong> of the file, and the folder structure must match the package name!",
          "There are <strong>3 ways to access a class from another package</strong>: (1) Fully Qualified Name (<code>java.util.Scanner</code>), (2) Single-class import (<code>import java.util.Scanner;</code>), and (3) Wildcard import (<code>import java.util.*;</code>). Bonus: <strong><code>import static</code></strong> imports static members directly (e.g., <code>import static util.Validator.*;</code> so you call <code>isValidMobile(...)</code> without the class prefix!).",
          "<strong>Runnable JAR:</strong> Bundle compiled <code>.class</code> files with a manifest declaring <code>Main-Class: ...</code> via <code>jar cfm minibank.jar MANIFEST.MF -C out .</code>, then launch anywhere with <code>java -jar minibank.jar</code>."
        ],
        keyPoints: [
          "<strong><code>protected</code> subtle rule:</strong> Accessible in another package <em>only through inheritance</em> (subclass reference inside the subclass, just like <code>p2.cl_dfrt_pkg</code> in <code>Package _ Access Specifier.pdf</code>!).",
          "<code>javac -d out ...</code> automatically creates matching package subdirectories inside <code>out/</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Folders on Your Computer",
          text: "Packages are folders preventing two <code>Account.java</code> files from clashing. <code>PATH</code> tells Windows where the <em>tools</em> live (<code>javac.exe</code>, <code>java.exe</code>). <code>CLASSPATH</code> tells Java where your compiled <em><code>.class</code> and <code>.jar</code></em> files live!"
        },
        code: {
          filename: "p2/AccessTest.java",
          source: `// File: p1/MyClass1.java -> package p1;
//   void show()          -> default (package-private)
//   protected void pro() -> protected
//   public void pub()    -> public

package p2;
import p1.MyClass1;
import static java.lang.Math.sqrt; // Static import!

class SubOtherPkg extends MyClass1 {
    void test() {
        // show();  // ERROR: default is NOT visible outside p1
        show_pro(); // OK: protected IS visible in subclass!
        show_pub(); // OK: public is visible everywhere
        System.out.println("sqrt(16) = " + sqrt(16)); // No Math. prefix!
    }
}`,
          output: `hello from protected access specifier
hello from public access specifier
sqrt(16) = 4.0`
        },
        tables: [
          {
            caption: "Table 9-1: Class Member Access Modifiers (Abstract.pdf p. 18)",
            headers: ["Location", "private", "No Modifier (default)", "protected", "public"],
            rows: [
              ["Same class", "YES", "YES", "YES", "YES"],
              ["Same package subclass", "NO", "YES", "YES", "YES"],
              ["Same package non-subclass", "NO", "YES", "YES", "YES"],
              ["Different package subclass", "NO", "NO", "YES", "YES"],
              ["Different package non-subclass", "NO", "NO", "NO", "YES"]
            ]
          },
          {
            caption: "PATH vs CLASSPATH (Abstract.pdf p. 19)",
            headers: ["Aspect", "PATH", "CLASSPATH"],
            rows: [
              ["Used by", "Operating System", "JVM Application ClassLoader"],
              ["Locates", "Executable files (<code>javac.exe</code>, <code>java.exe</code>)", "Compiled <code>.class</code> &amp; <code>.jar</code> files"],
              ["Overridden by CLI flag?", "No (global OS env)", "Yes (<code>-cp</code> / <code>-classpath</code>)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Memorize <strong>Table 9-1</strong> (100% exam certainty!) and <strong>PATH vs CLASSPATH</strong>."
          ],
          questions: [
            {
              type: "Short",
              q: "What is the difference between default (package-private) and protected access?",
              a: "Both are visible inside the same package (subclass or non-subclass). The only difference is in a <strong>different package</strong>: <code>default</code> is inaccessible everywhere outside its package, while <code>protected</code> remains accessible inside subclasses of other packages."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "A field with NO access modifier (default) in package p1 is accessed by a subclass in package p2. Result?",
            options: [
              "Accessible directly",
              "Accessible via super.field",
              "Compile-time error: not visible",
              "Runtime SecurityException"
            ],
            answer: 2,
            explanation: "Default (package-private) members are NEVER visible outside their own package, even to subclasses."
          },
          {
            type: "MCQ",
            q: "Which environment variable tells the JVM where to find .class and .jar files?",
            options: ["PATH", "JAVA_HOME", "CLASSPATH", "JDK_BIN"],
            answer: 2,
            explanation: "CLASSPATH locates .class and .jar files (and can be overridden with -cp); PATH locates OS executables like javac.exe."
          }
        ]
      },
      {
        id: "u4-t8",
        title: "Custom Annotations & Runtime Reflection",
        tags: ["@Retention", "@Target", "Reflection", "Field"],
        relatedPracticals: [7, 13, 14],
        sourceRef: "CEUE203 Practical 7 (AnnotationValidator & @Id)",
        explanation: [
          "<strong>Annotations</strong> attach structured metadata to classes, methods, or fields (like <code>@Override</code>, <code>@FunctionalInterface</code>, <code>@Test</code>). You can define custom annotations using <code>@interface</code>.",
          "Two <strong>meta-annotations</strong> control every custom annotation: <strong><code>@Target</code></strong> specifies <em>where</em> it can be placed (e.g., <code>ElementType.FIELD</code>, <code>METHOD</code>), and <strong><code>@Retention</code></strong> specifies <em>how long</em> it survives — use <strong><code>RetentionPolicy.RUNTIME</code></strong> whenever code needs to inspect it via reflection!",
          "<strong>Reflection</strong> (<code>java.lang.reflect</code>) lets Java inspect and read objects' own fields, annotations, and methods at runtime — via <code>obj.getClass().getDeclaredFields()</code>, <code>field.isAnnotationPresent(...)</code>, <code>field.setAccessible(true)</code> (to read <code>private</code> fields!), and <code>field.get(obj)</code>. Frameworks like JUnit, Spring, and Hibernate work exactly this way!"
        ],
        keyPoints: [
          "Without <code>@Retention(RetentionPolicy.RUNTIME)</code>, custom annotations default to <code>CLASS</code> retention and are invisible to reflection at runtime!",
          "<code>getDeclaredFields()</code> returns ALL fields declared in that class (including <code>private</code>), whereas <code>getFields()</code> returns only <code>public</code> fields (incl. inherited)."
        ],
        analogy: {
          title: "Real-World Analogy — Sticky Inspection Tags",
          text: "An annotation like <code>@Positive</code> is a bright sticker pasted onto a field box. On its own, a sticker does nothing! <code>AnnotationValidator</code> (reflection) is the quality inspector who scans every box's stickers at runtime and flags any box breaking its rule."
        },
        code: {
          filename: "AnnotationReflectionDemo.java",
          source: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
@interface Positive {
    String message() default "must be > 0";
}

class DemoAcc {
    @Positive
    private long balance;
    DemoAcc(long balance) { this.balance = balance; }
}

public class AnnotationReflectionDemo {
    public static void main(String[] args) throws Exception {
        DemoAcc acc = new DemoAcc(-100);
        for (Field f : acc.getClass().getDeclaredFields()) {
            if (f.isAnnotationPresent(Positive.class)) {
                f.setAccessible(true); // Needed for private field
                long val = (long) f.get(acc);
                if (val <= 0) {
                    System.out.println(f.getName() + ": " + f.getAnnotation(Positive.class).message());
                }
            }
        }
    }
}`,
          output: `balance: must be > 0`
        },
        tables: [
          {
            caption: "@Retention Policies",
            headers: ["Policy", "Visible in Source?", "In .class?", "Readable by Reflection at Runtime?"],
            rows: [
              ["<code>SOURCE</code>", "YES", "NO (discarded by javac)", "NO"],
              ["<code>CLASS</code> (default)", "YES", "YES", "NO"],
              ["<code>RUNTIME</code>", "YES", "YES", "<strong>YES</strong>"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "All 3 Practical 7 Viva Qs: purpose of <code>@Retention</code> &amp; <code>@Target</code>, what <code>getDeclaredFields()</code> returns, and how annotations + reflection power frameworks."
          ],
          questions: [
            {
              type: "Short",
              q: "Why must we call field.setAccessible(true) inside AnnotationValidator?",
              a: "Because model fields like <code>balance</code> and <code>accountNumber</code> are declared <code>private</code> for encapsulation. Without <code>setAccessible(true)</code>, calling <code>field.get(obj)</code> throws <code>IllegalAccessException</code>."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which @Retention policy is required to read an annotation using reflection at runtime?",
            options: ["SOURCE", "CLASS", "RUNTIME", "PACKAGE"],
            answer: 2,
            explanation: "Only RetentionPolicy.RUNTIME keeps the annotation accessible to reflection while the JVM runs."
          },
          {
            type: "MCQ",
            q: "What is the difference between getFields() and getDeclaredFields()?",
            options: [
              "getDeclaredFields() returns private/protected/default/public fields declared directly in that class",
              "getFields() returns private fields too",
              "getDeclaredFields() only returns static fields",
              "No difference"
            ],
            answer: 0,
            explanation: "getDeclaredFields() returns all fields declared on the class regardless of access modifier (excluding inherited fields)."
          }
        ]
      }
    ]
  },

  /* ===================================================================
     UNIT 5: Exception Handling
     =================================================================== */
  {
    id: "u5",
    number: 5,
    title: "Exception Handling",
    shortTitle: "Exception Handling",
    sourceFiles: [
      "Exception Handling.pdf",
      "Ch10 Exception Handling.pdf"
    ],
    summary:
      "Throwable hierarchy, Error vs Exception, try/catch/multiple catch/nested try, throw/throws/finally, checked vs unchecked built-in tables, custom & chained exceptions, multi-catch & try-with-resources.",
    topics: [
      {
        id: "u5-t1",
        title: "Exception Fundamentals, Error vs Exception & Hierarchy",
        tags: ["Throwable", "Error", "Exception", "Stack Trace"],
        relatedPracticals: [8],
        sourceRef: "Exception Handling.pdf (pp. 1–8) • Ch10 Exception Handling.pdf (pp. 1–5)",
        explanation: [
          "An <strong>exception</strong> is an unexpected runtime event that disrupts a program's normal instruction flow. In Java, every exception is an <strong>object</strong> carrying three details: (1) <strong>exception name</strong>, (2) <strong>description message</strong>, and (3) <strong>stack trace</strong> (the exact chain of method calls and line numbers leading to the crash).",
          "<strong><code>java.lang.Throwable</code></strong> sits at the root of the hierarchy with two distinct branches: <strong><code>Error</code></strong> (catastrophic JVM-level failures like <code>StackOverflowError</code> or <code>OutOfMemoryError</code> — programs shouldn't try to catch these) and <strong><code>Exception</code></strong> (conditions user programs should handle).",
          "Remember: Exception handling does <em>not</em> magically repair a bug — it provides an <strong>alternate recovery path</strong> so the application doesn't crash abnormally and dump raw stack traces at end users!"
        ],
        keyPoints: [
          "Five core keywords: <code>try</code>, <code>catch</code>, <code>finally</code>, <code>throw</code>, <code>throws</code>.",
          "If a method doesn't catch an exception, the JVM passes it to the <strong>default exception handler</strong>, which prints the stack trace and terminates."
        ],
        analogy: {
          title: "Real-World Analogy — Car Airbag vs Engine Explosion",
          text: "An <code>Exception</code> is a flat tire or pothole — stressful, but a good driver handles it safely (pulls over, uses spare). An <code>Error</code> is the car engine catching fire on the highway — your software cannot recover cleanly."
        },
        diagram: {
          caption: "Java Exception Hierarchy (Ch10 Exception Handling.pdf p. 3)",
          ascii: `                      java.lang.Throwable
                     ┌─────────┴──────────┐
                Exception               Error
            ┌───────┴────────┐      (OutOfMemoryError,
     RuntimeException    IO/SQL/     StackOverflowError)
     (Unchecked: /0,     Custom
      NullPtr, OOB)      (Checked!)`
        },
        code: {
          filename: "UncaughtVsHandled.java",
          source: `public class UncaughtVsHandled {
    public static void main(String[] args) {
        try {
            int d = 0;
            int a = 42 / d;                         // Throws ArithmeticException
            System.out.println("This won't print"); // Skipped immediately!
        } catch (ArithmeticException e) {
            System.out.println("Handled: " + e);    // Uses Throwable.toString()
        }
        System.out.println("Program continues cleanly.");
    }
}`,
          output: `Handled: java.lang.ArithmeticException: / by zero
Program continues cleanly.`
        },
        tables: [
          {
            caption: "Error vs Exception",
            headers: ["Feature", "Error", "Exception"],
            rows: [
              ["Cause", "JVM / system environment failure", "Program logic or external I/O condition"],
              ["Recoverable?", "Generally NO", "YES (via try-catch)"],
              ["Checked/Unchecked", "Always unchecked", "Checked OR Unchecked (RuntimeException)"],
              ["Examples", "OutOfMemoryError, StackOverflowError", "IOException, ArithmeticException, InsufficientFundsException"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Draw the <code>Throwable</code> hierarchy tree in every long exception-handling answer!",
            "Name the 3 items stored inside an exception object: <strong>name, description, stack trace</strong>."
          ],
          questions: [
            {
              type: "Short",
              q: "What happens when an exception is never caught by any method?",
              a: "The JVM unwinds the call stack and hands the exception object to the <strong>default exception handler</strong>, which prints the exception name, description, and stack trace, and abnormally terminates the thread/program."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which class sits at the very top of Java's exception & error hierarchy?",
            options: ["Exception", "Error", "Throwable", "RuntimeException"],
            answer: 2,
            explanation: "Both Exception and Error extend java.lang.Throwable (which extends Object)."
          },
          {
            type: "MCQ",
            q: "After catch handles an exception from line 3 of a try block, where does execution continue?",
            options: [
              "Returns to line 4 inside the try block",
              "Restarts the try block from line 1",
              "Continues right after the try-catch (or finally) block",
              "Terminates the program"
            ],
            answer: 2,
            explanation: "catch is NOT called like a method — control never returns to the remaining lines of the try block (Ch10 PDF p. 6)."
          }
        ]
      },
      {
        id: "u5-t2",
        title: "try, Multiple catch Blocks & Nested try",
        tags: ["try-catch", "Multiple Catch", "Unreachable Code", "Nested try"],
        relatedPracticals: [8],
        sourceRef: "Ch10 Exception Handling.pdf (pp. 5–13)",
        explanation: [
          "Code that might fail goes inside <code>try { ... }</code> (braces mandatory — cannot wrap a single statement without <code>{}</code>!). One <code>try</code> can have multiple <code>catch</code> blocks inspected strictly <strong>top-to-bottom</strong> — only the <em>first</em> matching catch runs.",
          "<strong>Critical Unreachable-Catch Rule (<code>SuperSubCatch</code>, Ch10 p. 9):</strong> Always order catch blocks from <strong>most specific subclass → most general superclass</strong>! Putting <code>catch (Exception e)</code> before <code>catch (ArithmeticException e)</code> causes a <strong>compile-time error</strong> (unreachable code).",
          "<strong>Nested <code>try</code>:</strong> A <code>try</code> block can sit inside another <code>try</code> block (either explicitly or implicitly via a method call). If the inner <code>try</code> has no matching catch, the exception propagates outward to the enclosing <code>try</code>'s catch blocks."
        ],
        keyPoints: [
          "Each <code>try</code> must be followed by at least one <code>catch</code> or a <code>finally</code> block.",
          "Printing <code>e</code> invokes <code>Throwable.toString()</code>; <code>e.getMessage()</code> returns only the description; <code>e.printStackTrace()</code> dumps the full call stack."
        ],
        analogy: {
          title: "Real-World Analogy — Fishing Nets Ordered Smallest First",
          text: "Multiple catch blocks are stacked fishing nets. Put the fine net (<code>ArithmeticException</code>) on top and the huge net (<code>Exception</code>) underneath. If you put the huge catch-all net on top, nothing ever reaches the smaller nets below!"
        },
        code: {
          filename: "MultipleAndNestedCatch.java",
          source: `public class MultipleAndNestedCatch {
    public static void main(String[] args) {
        try {
            int a = args.length;
            System.out.println("a = " + a);
            try {
                if (a == 0) {
                    int b = 42 / a;          // Not caught by inner -> bubbles out!
                } else {
                    int[] c = {1};
                    c[42] = 99;              // Caught by inner catch
                }
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("Inner catch: " + e);
            }
        } catch (ArithmeticException e) {
            System.out.println("Outer catch: " + e);
        }
        // NOTE: catch (Exception e) BEFORE ArithmeticException -> COMPILE ERROR!
    }
}`,
          output: `// Run with no args:
a = 0
Outer catch: java.lang.ArithmeticException: / by zero

// Run with 1 arg:
a = 1
Inner catch: java.lang.ArrayIndexOutOfBoundsException: Index 42 out of bounds for length 1`
        },
        tables: [
          {
            caption: "Catch Ordering Rule",
            headers: ["Order", "Compiles?", "Reason"],
            rows: [
              ["<code>ArithmeticException</code> then <code>Exception</code>", "YES", "Specific handled first; general fallback last"],
              ["<code>Exception</code> then <code>ArithmeticException</code>", "NO", "Subclass catch is unreachable code"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Trace the <code>NestTry</code> &amp; <code>SuperSubCatch</code> examples from Ch10 pp. 9–13 — frequent university output/error questions!"
          ],
          questions: [
            {
              type: "Short",
              q: "Why does placing catch (Exception e) before catch (ArithmeticException e) fail to compile?",
              a: "Because <code>ArithmeticException</code> is a subclass of <code>Exception</code>. The first catch matches every Exception (including ArithmeticException), making the second catch unreachable — which is a compile-time error in Java."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which catch ordering compiles successfully?",
            options: [
              "catch (Exception e) {} catch (IOException e) {}",
              "catch (Throwable t) {} catch (RuntimeException e) {}",
              "catch (ArithmeticException e) {} catch (Exception e) {}",
              "catch (Exception e) {} catch (NullPointerException e) {}"
            ],
            answer: 2,
            explanation: "Subclass (ArithmeticException) MUST precede superclass (Exception)."
          },
          {
            type: "MCQ",
            q: "When an inner try block throws an exception with no matching inner catch, what happens?",
            options: [
              "The exception is silently ignored",
              "It propagates outward to the enclosing try's catch blocks",
              "Compile error",
              "Only finally runs and program resumes inside inner try"
            ],
            answer: 1,
            explanation: "The JVM unwinds out to the enclosing try block to search for a matching catch handler."
          }
        ]
      },
      {
        id: "u5-t3",
        title: "throw, throws & finally",
        tags: ["throw", "throws", "finally", "Rethrow"],
        relatedPracticals: [8],
        sourceRef: "Ch10 Exception Handling.pdf (pp. 14–20)",
        explanation: [
          "<strong><code>throw</code></strong> (singular, inside a method body) manually creates and throws ONE <code>Throwable</code> object right now — e.g., <code>throw new InvalidAmountException(\"must be &gt; 0\");</code>. You can also <strong>rethrow</strong> a caught exception inside a catch block (<code>throw e;</code>).",
          "<strong><code>throws</code></strong> (plural, in the method signature) warns callers that a method may throw certain <strong>checked exceptions</strong> without catching them itself: <code>void withdraw(long amt) throws InsufficientFundsException</code>.",
          "<strong><code>finally</code></strong> runs guaranteed cleanup code after <code>try</code>/<code>catch</code> — whether an exception occurred, didn't occur, was uncaught, or even if the method executes <strong><code>return;</code></strong> inside <code>try</code>! (Only extreme cases like <code>System.exit(0)</code> or JVM crash skip <code>finally</code>.)"
        ],
        keyPoints: [
          "You cannot <code>throw</code> a primitive or String — only an instance of <code>Throwable</code> or its subclass.",
          "If a method executes <code>try { return; } finally { cleanup(); }</code>, <code>cleanup()</code> STILL runs right before returning!"
        ],
        analogy: {
          title: "Real-World Analogy — Fire Alarm, Warning Sign & Turn-Off-Lights Rule",
          text: "<code>throw</code> is pulling the fire alarm right now. <code>throws</code> is posting a warning sign on the lab door (&ldquo;Caution: may spill acid&rdquo;). <code>finally</code> is the rule &ldquo;Always lock the door when leaving&rdquo; — whether the experiment succeeded, failed, or you left early!"
        },
        code: {
          filename: "FinallyAndThrowDemo.java",
          source: `public class FinallyAndThrowDemo {
    static void procA() {
        try {
            System.out.println("inside procA");
            throw new RuntimeException("demo");
        } finally {
            System.out.println("procA's finally");
        }
    }

    static void procB() {
        try {
            System.out.println("inside procB");
            return; // finally STILL executes before returning!
        } finally {
            System.out.println("procB's finally");
        }
    }

    public static void main(String[] args) {
        try { procA(); } catch (Exception e) { System.out.println("Exception caught"); }
        procB();
    }
}`,
          output: `inside procA
procA's finally
Exception caught
inside procB
procB's finally`
        },
        tables: [
          {
            caption: "throw vs throws vs final vs finally",
            headers: ["Keyword", "Where Used", "Purpose"],
            rows: [
              ["<code>throw</code>", "Inside method body", "Explicitly throws ONE exception object"],
              ["<code>throws</code>", "Method declaration signature", "Declares checked exception(s) method may propagate"],
              ["<code>final</code>", "Variable / method / class", "Prevents modification / overriding / inheritance"],
              ["<code>finally</code>", "After try / catch block", "Cleanup code that executes regardless of outcome"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Classic university question: <strong><code>throw</code> vs <code>throws</code></strong> and <strong><code>final</code> vs <code>finally</code> vs <code>finalize()</code></strong>!",
            "Notice in <code>procA()</code>: <code>procA's finally</code> prints <em>before</em> <code>Exception caught</code> in <code>main()</code>!"
          ],
          questions: [
            {
              type: "Short",
              q: "Does finally execute if there is a return statement inside try?",
              a: "<strong>Yes.</strong> Whenever a method leaves a try block (normally, via exception, or via <code>return</code>), the <code>finally</code> block executes right before control returns to the caller."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which keyword is used inside a method body to explicitly fire an exception instance?",
            options: ["throws", "throw", "catch", "raise"],
            answer: 1,
            explanation: "throw fires an actual Throwable instance; throws declares exception types in the method header."
          },
          {
            type: "Predict Output",
            q: "What prints?",
            code: `static int test() {
    try { System.out.print("T "); return 1; }
    finally { System.out.print("F "); }
}
public static void main(String[] args) { System.out.print(test()); }`,
            options: ["T 1", "T F 1", "F T 1", "T 1 F"],
            answer: 1,
            explanation: "try prints T, evaluates return 1, runs finally (prints F), then returns 1 to main."
          }
        ]
      },
      {
        id: "u5-t4",
        title: "Checked vs Unchecked Built-in Exceptions (Tables 10-1 & 10-2)",
        tags: ["Checked", "Unchecked", "RuntimeException", "Throwable Methods"],
        relatedPracticals: [8],
        sourceRef: "Ch10 Exception Handling.pdf (pp. 20–23)",
        explanation: [
          "<strong>Unchecked Exceptions</strong> are subclasses of <code>RuntimeException</code> (and <code>Error</code>). The compiler does <em>NOT</em> force you to catch or declare them — they usually indicate programming bugs like dividing by zero or dereferencing <code>null</code>.",
          "<strong>Checked Exceptions</strong> are all other subclasses of <code>Exception</code> (e.g., <code>IOException</code>, <code>ClassNotFoundException</code>, <code>InterruptedException</code>, and custom <code>BankException</code>). The compiler <strong>enforces</strong> the Handle-or-Declare rule: you must either catch them in <code>try-catch</code> or list them in <code>throws</code>!"
        ],
        keyPoints: [
          "Top <code>Throwable</code> methods (Table 10-3): <code>getMessage()</code>, <code>toString()</code>, <code>printStackTrace()</code>, <code>getCause()</code>, <code>initCause()</code>, <code>getSuppressed()</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Seatbelt Sensor vs Speed Limit",
          text: "A <strong>checked exception</strong> is like your car refusing to stop beeping until you fasten your seatbelt (compiler won't let you build until you acknowledge it). An <strong>unchecked exception</strong> happens only if you drive recklessly into a wall at runtime!"
        },
        code: {
          filename: "CheckedVsUnchecked.java",
          source: `public class CheckedVsUnchecked {
    // Checked exception MUST be declared with throws (or caught):
    static void pauseBriefly() throws InterruptedException {
        Thread.sleep(10);
    }

    // Unchecked RuntimeException needs NO throws declaration:
    static int divide(int a, int b) {
        return a / b;
    }

    public static void main(String[] args) {
        try {
            pauseBriefly();
            System.out.println("10 / 2 = " + divide(10, 2));
        } catch (InterruptedException e) {
            System.out.println("Interrupted: " + e.getMessage());
        }
    }
}`,
          output: `10 / 2 = 5`
        },
        tables: [
          {
            caption: "Table 10-1: Key Unchecked Exceptions (java.lang RuntimeException)",
            headers: ["Exception", "Meaning"],
            rows: [
              ["<code>ArithmeticException</code>", "Arithmetic error (e.g., integer divide by zero)"],
              ["<code>ArrayIndexOutOfBoundsException</code>", "Invalid array index"],
              ["<code>NullPointerException</code>", "Using a null reference"],
              ["<code>NumberFormatException</code>", "Invalid String → numeric conversion"],
              ["<code>ClassCastException</code>", "Invalid object downcast"],
              ["<code>NegativeArraySizeException</code>", "Array created with negative length"],
              ["<code>IllegalArgumentException</code>", "Illegal argument passed to method"],
              ["<code>IllegalStateException</code>", "Object/app in invalid state (e.g., starting Thread twice)"],
              ["<code>IllegalMonitorStateException</code>", "wait()/notify() called without holding object lock"]
            ]
          },
          {
            caption: "Table 10-2: Key Checked Exceptions (Must Catch or Declare)",
            headers: ["Exception", "Meaning"],
            rows: [
              ["<code>ClassNotFoundException</code>", "Requested class not found by ClassLoader"],
              ["<code>CloneNotSupportedException</code>", "clone() called without implementing Cloneable"],
              ["<code>IllegalAccessException</code>", "Access to class/field denied (e.g., private reflection)"],
              ["<code>InstantiationException</code>", "Trying to instantiate abstract class/interface"],
              ["<code>InterruptedException</code>", "Waiting/sleeping thread was interrupted"],
              ["<code>NoSuchFieldException</code> / <code>NoSuchMethodException</code>", "Missing field/method during reflection"],
              ["<code>IOException</code> (java.io)", "File read/write/stream failure"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct Practical 8 Viva Q1: <em>&ldquo;Difference between checked and unchecked exceptions?&rdquo;</em> — give compile-time check rule + 3 examples of each!"
          ],
          questions: [
            {
              type: "Short",
              q: "Differentiate between Checked and Unchecked exceptions.",
              a: "<strong>Checked exceptions</strong> (direct subclasses of <code>Exception</code>, e.g., <code>IOException</code>, <code>InterruptedException</code>) are verified by <code>javac</code> at compile time — you must catch or declare them. <strong>Unchecked exceptions</strong> extend <code>RuntimeException</code> (e.g., <code>NullPointerException</code>, <code>ArithmeticException</code>) and are checked only at runtime."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which of the following is a CHECKED exception?",
            options: [
              "NullPointerException",
              "NumberFormatException",
              "InterruptedException",
              "IllegalMonitorStateException"
            ],
            answer: 2,
            explanation: "InterruptedException extends Exception directly (not RuntimeException), so the compiler forces you to handle or declare it."
          },
          {
            type: "MCQ",
            q: "Which unchecked exception is thrown when Integer.parseInt(\"abc\") runs?",
            options: [
              "ArithmeticException",
              "NumberFormatException",
              "ClassCastException",
              "InputMismatchException"
            ],
            answer: 1,
            explanation: "Invalid string-to-number conversion throws NumberFormatException (Ch10 Table 10-1)."
          }
        ]
      },
      {
        id: "u5-t5",
        title: "Custom Exceptions & Chained Exceptions",
        tags: ["Custom Exception", "Chained Exception", "getCause", "initCause"],
        relatedPracticals: [8],
        sourceRef: "Ch10 Exception Handling.pdf (pp. 22–28) • CEUE203 Practical 8",
        explanation: [
          "Built-in exceptions can't describe domain-specific failures like &ldquo;short by 4000 rupees&rdquo; or &ldquo;warehouse out of stock&rdquo;. Creating a <strong>custom checked exception</strong> is easy: extend <code>Exception</code> (or extend <code>RuntimeException</code> for unchecked), add custom fields like <code>shortfall</code>, and override <code>toString()</code> or pass a message to <code>super(msg)</code>!",
          "<strong>Chained Exceptions</strong> (<code>getCause()</code>, <code>initCause()</code>, or <code>super(msg, cause)</code>) let a higher-level exception wrap the original root cause so debugging never loses the underlying error (e.g., an <code>IOException</code> wrapped inside a <code>BankException</code>)."
        ],
        keyPoints: [
          "<code>initCause()</code> can only be called <strong>once</strong> per exception object (and not if a cause was already passed to the constructor).",
          "In Practical 8, <code>BankException</code> extends <code>Exception</code>, and <code>InsufficientFundsException</code> extends <code>BankException</code> storing <code>long shortfall</code>."
        ],
        analogy: {
          title: "Real-World Analogy — Detailed Doctor's Note",
          text: "A generic error says &ldquo;Something failed.&rdquo; A custom <code>InsufficientFundsException(4000)</code> is a proper report carrying the exact shortfall figure. A <strong>chained exception</strong> staples the original lab test (<code>cause</code>) to the back so the senior doctor sees the root reason too!"
        },
        code: {
          filename: "CustomAndChainedDemo.java",
          source: `class ShortfallException extends Exception {
    private final long shortfall;
    ShortfallException(long shortfall) {
        super("Withdrawal failed: short by " + shortfall);
        this.shortfall = shortfall;
    }
    long getShortfall() { return shortfall; }
}

public class CustomAndChainedDemo {
    static void withdraw(long balance, long amount) throws ShortfallException {
        if (amount > balance) throw new ShortfallException(amount - balance);
    }

    public static void main(String[] args) {
        try {
            withdraw(1000, 5000);
        } catch (ShortfallException e) {
            System.out.println(e.getMessage() + " (field=" + e.getShortfall() + ")");
        }

        // Chained exception example (Ch10 p. 27)
        try {
            NullPointerException top = new NullPointerException("top layer");
            top.initCause(new ArithmeticException("root cause"));
            throw top;
        } catch (NullPointerException e) {
            System.out.println("Caught: " + e);
            System.out.println("Original cause: " + e.getCause());
        }
    }
}`,
          output: `Withdrawal failed: short by 4000 (field=4000)
Caught: java.lang.NullPointerException: top layer
Original cause: java.lang.ArithmeticException: root cause`
        },
        tables: [
          {
            caption: "Chained Exception API (java.lang.Throwable)",
            headers: ["Constructor / Method", "Purpose"],
            rows: [
              ["<code>Exception(String msg, Throwable cause)</code>", "Creates exception with message and root cause"],
              ["<code>initCause(Throwable cause)</code>", "Attaches root cause once after creation"],
              ["<code>getCause()</code>", "Returns underlying cause (or null)"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Know how to write a custom exception carrying extra state (<code>shortfall</code>) + constructors — guaranteed exam/lab coding task!"
          ],
          questions: [
            {
              type: "Short",
              q: "How do you create a checked vs unchecked custom exception?",
              a: "Extend <strong><code>Exception</code></strong> for a checked custom exception (callers must handle/declare). Extend <strong><code>RuntimeException</code></strong> for an unchecked custom exception."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which method retrieves the underlying root exception from a chained exception?",
            options: ["getRoot()", "getParent()", "getCause()", "getInner()"],
            answer: 2,
            explanation: "Throwable.getCause() returns the wrapped cause exception (or null if none)."
          },
          {
            type: "MCQ",
            q: "What happens if you call e.initCause(...) twice on the same exception?",
            options: [
              "Replaces the first cause",
              "Chains them into a list",
              "Throws IllegalStateException",
              "Ignored silently"
            ],
            answer: 2,
            explanation: "initCause() may only be set once per exception object (Ch10 p. 27)."
          }
        ]
      },
      {
        id: "u5-t6",
        title: "JDK 7+ Features: Multi-catch, Precise Rethrow & try-with-resources",
        tags: ["Multi-catch", "try-with-resources", "AutoCloseable", "Suppressed"],
        relatedPracticals: [8, 11],
        sourceRef: "Ch10 Exception Handling.pdf (pp. 28–30) • CEUE203 Practicals 8 & 11",
        explanation: [
          "<strong>Multi-catch:</strong> Combine two or more unrelated exceptions that share the same handler using the pipe <code>|</code> operator: <code>catch (ArithmeticException | ArrayIndexOutOfBoundsException e)</code>. The catch parameter <code>e</code> is implicitly <strong><code>final</code></strong> (cannot reassign it) and alternatives cannot have a subclass/superclass relationship!",
          "<strong>More Precise (Final) Rethrow:</strong> When rethrowing an effectively final <code>catch (Exception e)</code> parameter, the compiler tracks the exact narrower checked exceptions the <code>try</code> block can actually throw.",
          "<strong><code>try-with-resources</code>:</strong> Declare any resource implementing <strong><code>AutoCloseable</code></strong> inside <code>try (Resource r = new Resource()) { ... }</code>. Java guarantees <strong><code>r.close()</code> runs automatically</strong> when the block exits — even if an exception is thrown! If both the body AND <code>close()</code> throw, the <strong>original body exception wins</strong> and the close error is attached as a <em>suppressed exception</em> (<code>e.getSuppressed()</code>)."
        ],
        keyPoints: [
          "Always prefer <code>try-with-resources</code> for files, streams, sockets, and database connections (used in Practicals 8 &amp; 11!).",
          "When multiple resources are opened in <code>try (R1 a = ...; R2 b = ...)</code>, they close in <strong>reverse order</strong> (<code>b.close()</code> then <code>a.close()</code>)."
        ],
        analogy: {
          title: "Real-World Analogy — Automatic Hotel Room Key Card",
          text: "Old <code>finally</code> is remembering to flip off every light switch manually as you rush out in an emergency. <code>try-with-resources</code> is a hotel key-card slot: the second you walk out (normally or in panic), power shuts off automatically — zero leaks!"
        },
        code: {
          filename: "TryWithResourcesDemo.java",
          source: `class Session implements AutoCloseable {
    public void work() { System.out.println("Working inside session..."); }
    @Override
    public void close() { System.out.println("Session auto-closed!"); }
}

public class TryWithResourcesDemo {
    public static void main(String[] args) {
        try (Session s = new Session()) {
            s.work();
            int x = 10 / 0; // Triggers ArithmeticException
        } catch (ArithmeticException | ArrayIndexOutOfBoundsException e) { // Multi-catch
            System.out.println("Caught: " + e);
        }
    }
}`,
          output: `Working inside session...
Session auto-closed!
Caught: java.lang.ArithmeticException: / by zero`
        },
        tables: [
          {
            caption: "3 JDK 7+ Exception Features (Ch10 pp. 28–29)",
            headers: ["Feature", "Syntax / Interface", "Key Rule"],
            rows: [
              ["try-with-resources", "<code>try (AutoCloseable r = ...)</code>", "Closes automatically in reverse order; original error preserved"],
              ["Multi-catch", "<code>catch (ExA | ExB e)</code>", "Types must be disjoint; <code>e</code> is implicitly final"],
              ["Precise rethrow", "<code>catch (final Exception e) { throw e; }</code>", "Compiler narrows thrown type to try block's actual exceptions"]
            ]
          }
        ],
        examBox: {
          bullets: [
            "Direct Practical 8 Viva Q3: <em>How does try-with-resources guarantee a resource is closed?</em>",
            "Note the output order above: <code>Session auto-closed!</code> prints <strong>BEFORE</strong> the <code>catch</code> block executes!"
          ],
          questions: [
            {
              type: "Short",
              q: "If both the try block and close() throw exceptions in try-with-resources, which one is reported?",
              a: "The <strong>original exception from the try block</strong> is thrown to the caller, and the exception thrown by <code>close()</code> is attached to it as a <em>suppressed exception</em> (accessible via <code>e.getSuppressed()</code>)."
            }
          ]
        },
        quiz: [
          {
            type: "MCQ",
            q: "Which interface must a class implement to be used inside try-with-resources?",
            options: ["Serializable", "CloseHandler", "AutoCloseable", "Finalizable"],
            answer: 2,
            explanation: "try-with-resources works with any type implementing java.lang.AutoCloseable (which Closeable also extends)."
          },
          {
            type: "MCQ",
            q: "In `catch (IOException | SQLException e)`, which statement is TRUE?",
            options: [
              "e can be reassigned to a new Exception inside catch",
              "e is implicitly final",
              "IOException can be a subclass of SQLException",
              "Only unchecked exceptions are allowed"
            ],
            answer: 1,
            explanation: "Multi-catch parameters are implicitly final and the listed exception types cannot have a parent-child relationship."
          }
        ]
      }
    ]
  }
);
