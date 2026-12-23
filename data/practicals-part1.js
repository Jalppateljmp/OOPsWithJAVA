/* =====================================================================
   Practicals Data — Part 1: Practicals 1 to 7
   Strictly populated from 2026-27-ODD-CEUE203-OOPJ-PracticalList.pdf
   (CHARUSAT FTE — Object-Oriented Programming, CEUE203)
   ===================================================================== */
window.OOP_DATA = window.OOP_DATA || {};
window.OOP_DATA.practicals = window.OOP_DATA.practicals || [];

window.OOP_DATA.practicals.push(
  /* ------------------------- PRACTICAL 1 ------------------------- */
  {
    id: "p1",
    number: 1,
    gitTag: "lab-01",
    title: "MiniBank Menu Shell (enum, record & switch Expression)",
    shortLabel: "Menu",
    co: "CO1",
    po: "PO1, PO2, PO3",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl (Hour 1: Part A, Hour 2: Part B) • ~2.5 hrs total",
    conceptTags: ["JDK/JVM", "enum", "record", "switch expression", "Scanner"],
    relatedTopics: ["u1-t2", "u1-t3", "u1-t7"],
    aim: "Set up your Java toolchain and GitHub repository (oop-minibank-<rollno>) and create MiniBank's interactive console menu shell using a record (BankInfo), an enum (MenuOption), Scanner, and a modern switch expression.",
    requirements: [
      "Set up environment (JDK 17+ / Codespaces) and create private GitHub repo oop-minibank-<rollno>.",
      "Create a public class named MiniBank containing the main method.",
      "Define a record BankInfo(String name, String branch) and print one BankInfo object as the application header.",
      "Define an enum MenuOption with constants OPEN_ACCOUNT, DEPOSIT, WITHDRAW, TRANSFER, and EXIT.",
      "Display the numbered menu to the user and read the chosen number with a Scanner.",
      "Use a switch expression on the choice to print a placeholder message; loop until EXIT is selected, then print goodbye."
    ],
    algorithm: [
      "<strong>Declare BankInfo record</strong> with two String components: <code>name</code> and <code>branch</code>.",
      "<strong>Declare MenuOption enum</strong> with the 5 exact constants in menu order: OPEN_ACCOUNT, DEPOSIT, WITHDRAW, TRANSFER, EXIT.",
      "<strong>In main()</strong>, create a <code>BankInfo</code> instance and print the formatted banner header.",
      "<strong>Open a Scanner</strong> on <code>System.in</code> and maintain a boolean loop flag <code>running = true</code>.",
      "<strong>Inside while (running)</strong>, print all numbered options using <code>MenuOption.values()</code>, read the integer choice, map invalid inputs safely, and use a <strong>switch expression</strong> on <code>MenuOption</code> to produce the message.",
      "<strong>Stop when EXIT</strong> is chosen (<code>running = false</code>), print the goodbye message, and close the Scanner."
    ],
    files: [
      {
        name: "MiniBank.java",
        code: `import java.util.Scanner;

// Immutable header carrier: Java auto-generates constructor, accessors, toString()
record BankInfo(String name, String branch) {}

// Fixed, type-safe set of menu actions
enum MenuOption {
    OPEN_ACCOUNT, DEPOSIT, WITHDRAW, TRANSFER, EXIT
}

public class MiniBank {
    public static void main(String[] args) {
        BankInfo info = new BankInfo("MiniBank", "CSPIT Changa Branch");
        System.out.println("=========================================");
        System.out.println("  " + info.name() + " — " + info.branch());
        System.out.println("  " + info);
        System.out.println("=========================================");

        Scanner sc = new Scanner(System.in);
        MenuOption[] options = MenuOption.values();
        boolean running = true;

        while (running) {
            System.out.println("\\n--- Main Menu ---");
            for (int i = 0; i < options.length; i++) {
                System.out.println((i + 1) + ". " + options[i]);
            }
            System.out.print("Enter choice (1-" + options.length + "): ");

            if (!sc.hasNextInt()) {
                System.out.println("Invalid input. Please enter a number.");
                sc.next(); // discard bad token
                continue;
            }

            int choice = sc.nextInt();
            if (choice < 1 || choice > options.length) {
                System.out.println("Invalid option (" + choice + "). Try again.");
                continue;
            }

            MenuOption selected = options[choice - 1];

            // Modern switch expression (JDK 14+): no fall-through, returns String directly
            String message = switch (selected) {
                case OPEN_ACCOUNT -> "Open Account — to be implemented in a later lab.";
                case DEPOSIT      -> "Deposit — to be implemented in a later lab.";
                case WITHDRAW     -> "Withdraw — to be implemented in a later lab.";
                case TRANSFER     -> "Transfer — to be implemented in a later lab.";
                case EXIT         -> {
                    running = false;
                    yield "Thank you for using MiniBank. Goodbye!";
                }
            };
            System.out.println(message);
        }
        sc.close();
    }
}`
      }
    ],
    sampleInput: `2
5`,
    expectedOutput: `=========================================
  MiniBank — CSPIT Changa Branch
  BankInfo[name=MiniBank, branch=CSPIT Changa Branch]
=========================================

--- Main Menu ---
1. OPEN_ACCOUNT
2. DEPOSIT
3. WITHDRAW
4. TRANSFER
5. EXIT
Enter choice (1-5): 2
Deposit — to be implemented in a later lab.

--- Main Menu ---
1. OPEN_ACCOUNT
2. DEPOSIT
3. WITHDRAW
4. TRANSFER
5. EXIT
Enter choice (1-5): 5
Thank you for using MiniBank. Goodbye!`,
    walkthrough: [
      { title: "record BankInfo", text: "One line gives immutable fields, canonical constructor, accessors (info.name() / info.branch()), equals, hashCode, and readable toString()." },
      { title: "enum MenuOption", text: "Prevents typos and guarantees the switch expression covers every valid action at compile time." },
      { title: "switch expression + yield", text: "Uses arrow syntax (->) so there is zero accidental fall-through; multi-statement EXIT branch returns its String using yield." },
      { title: "Input safety", text: "Checking sc.hasNextInt() and discarding invalid tokens avoids an InputMismatchException crash when someone enters text." }
    ],
    commonMistakes: [
      { title: "Calling info.getName() on a record", fix: "Records generate component-named accessors: use info.name() and info.branch() (no 'get' prefix)." },
      { title: "Forgetting semicolon after switch expression", fix: "When a switch expression assigns to a variable (String message = switch (...) { ... };), the closing brace MUST end with ';'." },
      { title: "Filename mismatch", fix: "public class MiniBank must live in a file named MiniBank.java with exact casing." }
    ],
    viva: [
      { q: "What is the role of the JVM, and what file does the javac compiler produce?", a: "<code>javac</code> compiles <code>.java</code> source code into OS-neutral <strong>bytecode (<code>.class</code> file)</strong>. The JVM loads, verifies, and executes that bytecode on the host OS using an interpreter + JIT compiler." },
      { q: "How does a switch expression differ from a traditional switch statement?", a: "A switch expression returns a value directly, uses arrow labels (<code>-&gt;</code>) with <strong>no fall-through</strong> (no <code>break</code> needed), uses <code>yield</code> for block arms, and checks exhaustiveness over enums." },
      { q: "Why is an enum a good choice for a fixed set of menu options, and a record for read-only data?", a: "An <code>enum</code> enforces a fixed, compile-time-checked set of constants. A <code>record</code> removes boilerplate for immutable data carriers by auto-generating final fields, constructor, accessors, <code>equals/hashCode/toString</code>." },
      { q: "What happens if the user types 'abc' when sc.nextInt() is called without hasNextInt()?", a: "Scanner throws <code>InputMismatchException</code> at runtime and leaves 'abc' in the input buffer; calling <code>sc.next()</code> clears the bad token." }
    ],
    partA: [
      {
        title: "1. Vending Machine (VendingMachine.java)",
        level: "Lab",
        requirements: [
          "Define enum Coin with constants ONE, TWO, FIVE, TEN.",
          "Set snack price = 15, running total = 0, create Scanner.",
          "Loop: read coin name, use switch expression to map Coin → value (1, 2, 5, 10), add to total, print running total.",
          "Stop loop once total >= 15 and print change (total - 15)."
        ],
        expectedOutput: "TEN then FIVE prints \"Paid. Change: 0\"; TEN then TEN prints \"Paid. Change: 5\".",
        code: `import java.util.Scanner;

enum Coin { ONE, TWO, FIVE, TEN }

public class VendingMachine {
    public static void main(String[] args) {
        final int PRICE = 15;
        int total = 0;
        Scanner sc = new Scanner(System.in);

        while (total < PRICE) {
            System.out.print("Insert coin (ONE/TWO/FIVE/TEN): ");
            String input = sc.next().trim().toUpperCase();
            try {
                Coin coin = Coin.valueOf(input);
                int value = switch (coin) {
                    case ONE  -> 1;
                    case TWO  -> 2;
                    case FIVE -> 5;
                    case TEN  -> 10;
                };
                total += value;
                System.out.println("Total so far: " + total);
            } catch (IllegalArgumentException e) {
                System.out.println("Invalid coin. Try ONE, TWO, FIVE, or TEN.");
            }
        }
        System.out.println("Paid. Change: " + (total - PRICE));
        sc.close();
    }
}`
      },
      {
        title: "2. Toll Booth (TollBooth.java)",
        level: "Lab",
        requirements: [
          "Define record Vehicle(String number, String type).",
          "Keep running toll total and three counters (bike, car, truck).",
          "Loop until number is \"done\": build Vehicle, switch on type (bike→20, car→50, truck→150), update total & counter.",
          "Print total toll and type with highest count."
        ],
        expectedOutput: "Two cars + one bike → \"Total toll: 120\", \"Most frequent: car\".",
        code: `import java.util.Scanner;

record Vehicle(String number, String type) {}

public class TollBooth {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int total = 0, bikes = 0, cars = 0, trucks = 0;

        while (true) {
            System.out.print("Vehicle number (or 'done'): ");
            String num = sc.next();
            if (num.equalsIgnoreCase("done")) break;

            System.out.print("Type (bike/car/truck): ");
            String type = sc.next().toLowerCase();
            Vehicle v = new Vehicle(num, type);

            int fee = switch (v.type()) {
                case "bike"  -> { bikes++;  yield 20; }
                case "car"   -> { cars++;   yield 50; }
                case "truck" -> { trucks++; yield 150; }
                default      -> { System.out.println("Unknown type"); yield 0; }
            };
            total += fee;
        }

        String most = "bike";
        int max = bikes;
        if (cars > max)   { max = cars;   most = "car"; }
        if (trucks > max) { max = trucks; most = "truck"; }

        System.out.println("Total toll: " + total);
        System.out.println("Most frequent: " + most);
        sc.close();
    }
}`
      },
      {
        title: "3. Rock-Paper-Scissors-Lizard-Spock (RPSLS.java)",
        level: "Advanced — Home",
        requirements: [
          "Define enum Move with ROCK, PAPER, SCISSORS, LIZARD, SPOCK.",
          "Write winner(Move a, Move b) returning 1 (a wins), -1 (b wins), or 0 (tie) using a switch expression.",
          "Play 5 rounds against random computer Move, print round results, track score, and print overall winner."
        ],
        expectedOutput: "Each round prints both moves and round winner; ends with e.g. \"You win 3–2\".",
        code: `import java.util.*;

enum Move { ROCK, PAPER, SCISSORS, LIZARD, SPOCK }

public class RPSLS {
    static int winner(Move a, Move b) {
        if (a == b) return 0;
        boolean aBeatsB = switch (a) {
            case SCISSORS -> b == Move.PAPER  || b == Move.LIZARD;
            case PAPER    -> b == Move.ROCK   || b == Move.SPOCK;
            case ROCK     -> b == Move.LIZARD || b == Move.SCISSORS;
            case LIZARD   -> b == Move.SPOCK  || b == Move.PAPER;
            case SPOCK    -> b == Move.SCISSORS || b == Move.ROCK;
        };
        return aBeatsB ? 1 : -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random rng = new Random();
        Move[] all = Move.values();
        int playerScore = 0, cpuScore = 0;

        for (int round = 1; round <= 5; round++) {
            System.out.print("Round " + round + " move: ");
            Move player = Move.valueOf(sc.next().trim().toUpperCase());
            Move cpu = all[rng.nextInt(all.length)];
            int res = winner(player, cpu);
            String label = switch (res) {
                case 1  -> { playerScore++; yield "You win round"; }
                case -1 -> { cpuScore++;    yield "Computer wins round"; }
                default -> "Tie";
            };
            System.out.println("You: " + player + " vs CPU: " + cpu + " -> " + label);
        }

        if (playerScore > cpuScore) System.out.println("You win " + playerScore + "-" + cpuScore);
        else if (cpuScore > playerScore) System.out.println("Computer wins " + cpuScore + "-" + playerScore);
        else System.out.println("Match tied " + playerScore + "-" + cpuScore);
        sc.close();
    }
}`
      }
    ],
    supplementary: [
      "Re-prompt the user when an invalid menu number is entered.",
      "Add a menu option that prints the bank's working hours."
    ],
    dataset: "No external dataset. User types menu choices (e.g., 1, 2, 3, 4, 5) at runtime.",
    applications: "The starting point of every menu-driven console application — ATM front-ends, point-of-sale terminals, kiosk software.",
    learningOutcome: "The student can set up the Java toolchain and write, compile, run and version-control a basic interactive program. (CO1)",
    postLab: "Commit and tag lab-01. Write a short README describing how to compile and run. Verify the menu loops correctly for every option, including EXIT.",
    rubrics: "Part A practice programs – 20%. Part B project (80%): Program compiles and menu runs – 40%; correct use of enum, record and switch expression – 30%; code clarity and naming conventions – 15%; viva (JVM, switch expression, record) – 15%."
  },

  /* ------------------------- PRACTICAL 2 ------------------------- */
  {
    id: "p2",
    number: 2,
    gitTag: "lab-02",
    title: "Customer & Account Classes (Encapsulation & Static IDs)",
    shortLabel: "Classes",
    co: "CO1",
    po: "PO1, PO2, PO3",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["Encapsulation", "Constructors", "this()", "static", "final", "Object Array"],
    relatedTopics: ["u1-t4", "u2-t1", "u2-t2", "u2-t5"],
    aim: "Create the foundational Customer and Account classes for MiniBank using encapsulation so balance can change only through deposit() and withdraw(), never directly, with static auto-generated IDs and constructor chaining.",
    requirements: [
      "Create class Customer with private fields name, email, mobile (String) and private final customerId (String). Use private static long customerCounter and private static generateCustomerId() (e.g., CUST101). Add constructor and public getters.",
      "Create class Account with private fields: final String accountNumber, String ownerName, long balance (whole rupees), boolean active. Generate accountNumber with a private static counter (e.g., AC0001).",
      "Add two constructors to Account: (ownerName, openingBalance) and (ownerName) chaining via this(ownerName, 0).",
      "Add public deposit(long amount) and public boolean withdraw(long amount) (returns false without changing balance if insufficient). Add getters; do NOT add setBalance().",
      "In main, create three Account objects inside an Account[] array, perform deposits and withdrawals, and print each balance."
    ],
    algorithm: [
      "<strong>Design Customer:</strong> Keep all fields private, mark <code>customerId</code> final, increment <code>static customerCounter</code> starting at 100 inside <code>generateCustomerId()</code>.",
      "<strong>Design Account:</strong> Mark <code>accountNumber</code> final, generate via <code>String.format(\"AC%04d\", ++accountCounter)</code>.",
      "<strong>Chain constructors:</strong> <code>Account(String ownerName)</code> calls <code>this(ownerName, 0)</code> as line 1.",
      "<strong>Protect balance:</strong> Omit <code>setBalance()</code>. Guard <code>deposit()</code> / <code>withdraw()</code> against negative amounts and insufficient funds.",
      "<strong>Test in main():</strong> Store 3 Account objects in <code>Account[] accounts</code>, execute deposit(2000), withdraw(3000), withdraw(10000), and print outcomes."
    ],
    files: [
      {
        name: "Customer.java",
        code: `public class Customer {
    private static long customerCounter = 100;

    private final String customerId;
    private String name;
    private String email;
    private String mobile;

    public Customer(String name, String email, String mobile) {
        this.customerId = generateCustomerId();
        this.name = name;
        this.email = email;
        this.mobile = mobile;
    }

    private static String generateCustomerId() {
        return "CUST" + (++customerCounter);
    }

    public String getCustomerId() { return customerId; }
    public String getName()       { return name; }
    public String getEmail()      { return email; }
    public String getMobile()     { return mobile; }
}`
      },
      {
        name: "Account.java",
        code: `public class Account {
    private static long accountCounter = 0;

    private final String accountNumber;
    private String ownerName;
    private long balance;
    private boolean active;

    // Primary constructor
    public Account(String ownerName, long openingBalance) {
        this.accountNumber = String.format("AC%04d", ++accountCounter);
        this.ownerName = ownerName;
        this.balance = Math.max(0, openingBalance);
        this.active = true;
    }

    // Overloaded constructor chaining with this()
    public Account(String ownerName) {
        this(ownerName, 0);
    }

    public void deposit(long amount) {
        if (amount <= 0) return; // guard negative/zero deposits
        balance += amount;
    }

    public boolean withdraw(long amount) {
        if (amount <= 0 || amount > balance) {
            return false; // balance remains unchanged
        }
        balance -= amount;
        return true;
    }

    // Read-only getters (NO setBalance!)
    public String getAccountNumber() { return accountNumber; }
    public String getOwnerName()     { return ownerName; }
    public long getBalance()         { return balance; }
    public boolean isActive()        { return active; }
}`
      },
      {
        name: "Lab02Main.java",
        code: `public class Lab02Main {
    public static void main(String[] args) {
        Customer c1 = new Customer("Riya", "riya@example.com", "9876543210");
        System.out.println("Created Customer: " + c1.getCustomerId() + " - " + c1.getName());

        Account[] accounts = {
            new Account("Riya", 5000),
            new Account("Aarav"),         // chains to this("Aarav", 0)
            new Account("Diya", 12000)
        };

        Account r = accounts[0];
        r.deposit(2000);
        System.out.println("After deposit(2000)   : " + r.getBalance());
        System.out.println("withdraw(3000) ok?    : " + r.withdraw(3000) + " | Bal: " + r.getBalance());
        System.out.println("withdraw(10000) ok?   : " + r.withdraw(10000) + " | Bal: " + r.getBalance());

        System.out.println("\\n--- All Accounts ---");
        for (Account acc : accounts) {
            System.out.println(acc.getAccountNumber() + " | " + acc.getOwnerName() + " | " + acc.getBalance());
        }
    }
}`
      }
    ],
    sampleInput: `// In code: Riya opening balance 5000
deposit(2000);
withdraw(3000);
withdraw(10000);`,
    expectedOutput: `Created Customer: CUST101 - Riya
After deposit(2000)   : 7000
withdraw(3000) ok?    : true | Bal: 4000
withdraw(10000) ok?   : false | Bal: 4000

--- All Accounts ---
AC0001 | Riya | 4000
AC0002 | Aarav | 0
AC0003 | Diya | 12000`,
    walkthrough: [
      { title: "No setBalance()", text: "Hiding balance behind private without a setter guarantees all balance updates obey deposit/withdraw rules." },
      { title: "private final accountNumber", text: "An account number is assigned once in the constructor and can never be mutated or forged afterward." },
      { title: "private static counter", text: "Shared across the whole class so AC0001, AC0002, AC0003 are unique; an instance counter would give AC0001 every time!" },
      { title: "Constructor chaining this()", text: "Reuses initialization logic so accountNumber generation and active=true happen in one single place." }
    ],
    commonMistakes: [
      { title: "Making accountCounter non-static", fix: "Every object would start at 0 and generate AC0001! Always declare counters static." },
      { title: "Placing code before this(...)", fix: "Java requires this(ownerName, 0) to be the very first line of the constructor." },
      { title: "Forgetting to check amount <= 0", fix: "A negative withdraw(-5000) would accidentally ADD money to the balance!" }
    ],
    viva: [
      { q: "What is encapsulation, and how do private fields with public getters enforce it?", a: "Encapsulation bundles data and methods together and hides internal state. Making fields <code>private</code> prevents direct external edits, while public getters expose read access and validated methods (<code>deposit</code>/<code>withdraw</code>) control writes." },
      { q: "Why is accountNumber declared final?", a: "Because an account's identity must never change once assigned during construction. Marking it <code>final</code> enforces immutability at compile time." },
      { q: "What is the difference between a static field and an instance field when generating ids?", a: "A <code>static</code> field has a single shared copy per class (increments 1, 2, 3 across all objects), whereas an instance field creates a fresh copy per object (always stays at 1)." },
      { q: "What happens if we try acc.balance = 99999; from Lab02Main?", a: "Compile-time error: <code>balance has private access in Account</code>." }
    ],
    partA: [
      {
        title: "1. Smart Thermostat (Thermostat.java)",
        level: "Lab",
        requirements: [
          "private String location, private int temperature, private static final int MIN=16, MAX=30, private static int activeCount=0.",
          "Constructor(location, startTemp): keep startTemp if in MIN..MAX else 22; increment activeCount.",
          "Constructor(location): chain with this(location, 22).",
          "raise() / lower() clamp within MIN..MAX with boundary messages; getTemperature() (no setter) and static getActiveCount()."
        ],
        expectedOutput: "Rises to 30 then \"Already at maximum (30)\", falls to 16 then \"Already at minimum (16)\", count 2.",
        code: `public class Thermostat {
    private static final int MIN = 16;
    private static final int MAX = 30;
    private static int activeCount = 0;

    private final String location;
    private int temperature;

    public Thermostat(String location, int startTemp) {
        this.location = location;
        this.temperature = (startTemp >= MIN && startTemp <= MAX) ? startTemp : 22;
        activeCount++;
    }

    public Thermostat(String location) { this(location, 22); }

    public void raise() {
        if (temperature < MAX) temperature++;
        else System.out.println("Already at maximum (" + MAX + ")");
    }

    public void lower() {
        if (temperature > MIN) temperature--;
        else System.out.println("Already at minimum (" + MIN + ")");
    }

    public int getTemperature() { return temperature; }
    public static int getActiveCount() { return activeCount; }

    public static void main(String[] args) {
        Thermostat t1 = new Thermostat("Living Room");
        Thermostat t2 = new Thermostat("Bedroom", 50); // defaults to 22
        for (int i = 0; i < 10; i++) { t1.raise(); System.out.print(t1.getTemperature() + " "); }
        System.out.println();
        for (int i = 0; i < 20; i++) { t1.lower(); System.out.print(t1.getTemperature() + " "); }
        System.out.println("\\nActive thermostats: " + getActiveCount());
    }
}`
      },
      {
        title: "2. Cinema Show (CinemaShow.java)",
        level: "Lab",
        requirements: [
          "private String title, private int seatsAvailable, private final int capacity, private static int totalBooked=0.",
          "Constructor(title, capacity) and Constructor(title) chaining to this(title, 100).",
          "book(int n) reduces seats and increments totalBooked returning true if enough seats; cancel(int n) caps at capacity."
        ],
        expectedOutput: "Over-booking prints false leaving seats unchanged; totalBooked equals successful bookings.",
        code: `public class CinemaShow {
    private static int totalBooked = 0;
    private final String title;
    private final int capacity;
    private int seatsAvailable;

    public CinemaShow(String title, int capacity) {
        this.title = title;
        this.capacity = capacity;
        this.seatsAvailable = capacity;
    }
    public CinemaShow(String title) { this(title, 100); }

    public boolean book(int n) {
        if (n <= 0 || n > seatsAvailable) return false;
        seatsAvailable -= n;
        totalBooked += n;
        return true;
    }
    public void cancel(int n) {
        if (n > 0) seatsAvailable = Math.min(capacity, seatsAvailable + n);
    }
    public int getSeatsAvailable() { return seatsAvailable; }
    public static int getTotalBooked() { return totalBooked; }

    public static void main(String[] args) {
        CinemaShow s = new CinemaShow("Interstellar", 50);
        System.out.println("book(30): " + s.book(30) + " | left: " + s.getSeatsAvailable());
        System.out.println("book(25): " + s.book(25) + " | left: " + s.getSeatsAvailable());
        s.cancel(10);
        System.out.println("after cancel(10) left: " + s.getSeatsAvailable());
        System.out.println("totalBooked: " + getTotalBooked());
    }
}`
      },
      {
        title: "3. Parking Lot (ParkingLot.java)",
        level: "Advanced — Home",
        requirements: [
          "Track twoWheelers, fourWheelers, final twoCap/fourCap, and static long revenue=0.",
          "park(type): bike +20, car +40, else print Full; leave(type): decrement never below 0."
        ],
        expectedOutput: "Full section refused; revenue = 20×twoParked + 40×fourParked.",
        code: `public class ParkingLot {
    private static long revenue = 0;
    private final int twoCap, fourCap;
    private int twoWheelers = 0, fourWheelers = 0;

    public ParkingLot(int twoCap, int fourCap) {
        this.twoCap = twoCap;
        this.fourCap = fourCap;
    }
    public void park(String type) {
        if (type.equalsIgnoreCase("two")) {
            if (twoWheelers < twoCap) { twoWheelers++; revenue += 20; System.out.println("Parked two-wheeler"); }
            else System.out.println("Full");
        } else if (type.equalsIgnoreCase("four")) {
            if (fourWheelers < fourCap) { fourWheelers++; revenue += 40; System.out.println("Parked four-wheeler"); }
            else System.out.println("Full");
        }
    }
    public void leave(String type) {
        if (type.equalsIgnoreCase("two") && twoWheelers > 0) twoWheelers--;
        else if (type.equalsIgnoreCase("four") && fourWheelers > 0) fourWheelers--;
    }
    public static void main(String[] args) {
        ParkingLot lot = new ParkingLot(1, 2);
        lot.park("two"); lot.park("two"); lot.park("four"); lot.park("four");
        lot.leave("two"); lot.park("two");
        System.out.println("Occupancy: 2W=" + lot.twoWheelers + ", 4W=" + lot.fourWheelers + " | Revenue=" + revenue);
    }
}`
      }
    ],
    supplementary: [
      "Add a helper that moves an amount from one Account to another using withdraw and deposit.",
      "Reject a deposit or withdrawal of a negative amount (return without changing the balance)."
    ],
    dataset: "No external dataset. Sample objects created in code (e.g., Riya with opening balance 5000).",
    applications: "Modelling real-world entities (accounts, customers, products) with controlled, valid state.",
    learningOutcome: "The student can design well-encapsulated classes and create and manipulate objects safely. (CO1)",
    postLab: "Commit and tag lab-02. Confirm balance cannot be modified from outside the class and withdraw returns false when funds are insufficient.",
    rubrics: "Part A – 20%. Part B (80%): Correct classes & encapsulation – 40%; constructors & static id generation – 25%; deposit/withdraw logic – 20%; naming & viva – 15%."
  },

  /* ------------------------- PRACTICAL 3 ------------------------- */
  {
    id: "p3",
    number: 3,
    gitTag: "lab-03",
    title: "Object Methods, Static Nested Address & clone()",
    shortLabel: "Object",
    co: "CO1",
    po: "PO1, PO2, PO3",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["toString", "equals/hashCode", "Static Nested Class", "Cloneable", "instanceof"],
    relatedTopics: ["u2-t6", "u3-t6"],
    aim: "Make Account and Customer behave properly by overriding toString(), equals(), hashCode(), adding a public static nested Address class, implementing Cloneable on Customer, and verifying object types with instanceof.",
    requirements: [
      "In Account, override toString() to return a readable line with accountNumber, ownerName, and balance.",
      "In Account, override equals(Object o) and hashCode() so two accounts are equal when their accountNumber values match.",
      "In Customer, add a public static nested class Address (line, city, pincode + getters), add an Address field and getAddress().",
      "In Customer, implement Cloneable and add clone() returning a copy of the customer.",
      "In main, print accounts using toString(), compare two accounts with equals(), and use instanceof."
    ],
    algorithm: [
      "<strong>Override Account.toString():</strong> Format <code>accountNumber + \" | \" + ownerName + \" | \" + balance</code>.",
      "<strong>Override equals &amp; hashCode together:</strong> Check <code>this == o</code>, check <code>instanceof Account</code>, compare <code>Objects.equals(accountNumber, other.accountNumber)</code>, and return <code>Objects.hash(accountNumber)</code>.",
      "<strong>Add static nested class <code>Customer.Address</code>:</strong> Keep line, city, pincode final with public getters.",
      "<strong>Implement <code>Cloneable</code> on Customer:</strong> Override <code>public Customer clone()</code> delegating to <code>super.clone()</code> (note: Address is immutable, so shallow copy is safe!).",
      "<strong>Verify in main():</strong> Print accounts, assert <code>a1.equals(a2) == true</code>, test cloning, and check <code>a1 instanceof Account</code>."
    ],
    files: [
      {
        name: "Account.java",
        code: `import java.util.Objects;

public class Account {
    private final String accountNumber;
    private String ownerName;
    private long balance;
    private boolean active;

    public Account(String accountNumber, String ownerName, long balance) {
        this.accountNumber = accountNumber;
        this.ownerName = ownerName;
        this.balance = balance;
        this.active = true;
    }

    public String toString() {
        return accountNumber + " | " + ownerName + " | " + balance
            + (active ? " [ACTIVE]" : " [INACTIVE]");
    }

    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Account)) return false;
        Account other = (Account) o;
        return Objects.equals(this.accountNumber, other.accountNumber);
    }

    public int hashCode() {
        return Objects.hash(accountNumber);
    }

    public String getAccountNumber() { return accountNumber; }
    public String getOwnerName()     { return ownerName; }
    public long getBalance()         { return balance; }
}`
      },
      {
        name: "Customer.java",
        code: `public class Customer implements Cloneable {
    // Public static nested class: usable as Customer.Address without outer instance
    public static class Address {
        private final String line;
        private final String city;
        private final String pincode;

        public Address(String line, String city, String pincode) {
            this.line = line;
            this.city = city;
            this.pincode = pincode;
        }
        public String getLine()    { return line; }
        public String getCity()    { return city; }
        public String getPincode() { return pincode; }
        public String toString()   { return line + ", " + city + " - " + pincode; }
    }

    private final String customerId;
    private String name;
    private Address address;

    public Customer(String customerId, String name, Address address) {
        this.customerId = customerId;
        this.name = name;
        this.address = address;
    }

    public Address getAddress() { return address; }
    public String getName()     { return name; }

    public Customer clone() {
        try {
            return (Customer) super.clone();
        } catch (CloneNotSupportedException e) {
            throw new AssertionError("Cloneable implemented", e);
        }
    }

    public String toString() {
        return customerId + " | " + name + " | " + address;
    }
}`
      },
      {
        name: "Lab03Main.java",
        code: `public class Lab03Main {
    public static void main(String[] args) {
        Account a1 = new Account("AC0001", "Riya", 4000);
        Account a2 = new Account("AC0001", "Riya", 4000);

        System.out.println(a1);                         // calls toString()
        System.out.println("a1.equals(a2): " + a1.equals(a2));
        System.out.println("Same hash?   : " + (a1.hashCode() == a2.hashCode()));
        System.out.println("instanceof?  : " + (a1 instanceof Account));

        Customer.Address addr = new Customer.Address("12 College Rd", "Anand", "388421");
        Customer c1 = new Customer("CUST101", "Riya", addr);
        Customer c2 = c1.clone();
        System.out.println("Original: " + c1);
        System.out.println("Cloned  : " + c2 + " (different ref? " + (c1 != c2) + ")");
    }
}`
      }
    ],
    sampleInput: `// In code: two Account objects with same accountNumber AC0001; one Customer with Address`,
    expectedOutput: `AC0001 | Riya | 4000 [ACTIVE]
a1.equals(a2): true
Same hash?   : true
instanceof?  : true
Original: CUST101 | Riya | 12 College Rd, Anand - 388421
Cloned  : CUST101 | Riya | 12 College Rd, Anand - 388421 (different ref? true)`,
    walkthrough: [
      { title: "equals & hashCode contract", text: "Comparing only accountNumber ensures HashMap/HashSet in Practical 12 treat duplicate IDs identically." },
      { title: "static class Address", text: "Doesn't keep a hidden reference to Customer, so you can build new Customer.Address(...) cleanly before creating Customer." },
      { title: "Cloneable marker", text: "Authorizes super.clone() to duplicate the object fields in memory without throwing CloneNotSupportedException." }
    ],
    commonMistakes: [
      { title: "Writing equals(Account other) instead of equals(Object o)", fix: "That OVERLOADS equals instead of overriding Object.equals(Object)! HashSet/HashMap will ignore it!" },
      { title: "Forgetting hashCode()", fix: "Two equal accounts with different hash codes break hash-based collections later in Practical 12." }
    ],
    viva: [
      { q: "Why must equals() and hashCode() be overridden together?", a: "The Java contract states equal objects MUST have identical hash codes. Otherwise hash-based structures (<code>HashSet</code>, <code>HashMap</code>) store/lookup them in wrong buckets." },
      { q: "What does the default Object.toString() return, and why override it?", a: "It returns <code>ClassName@hexHashCode</code> (e.g., <code>Account@4eec7777</code>). Overriding gives readable state for logs and debugging." },
      { q: "What is the difference between a static nested class and an inner class?", a: "A <code>static nested class</code> does NOT require an outer class instance and can't access outer instance fields; a non-static <code>inner class</code> requires an outer instance and can access all outer members including private ones." },
      { q: "Why did we implement Cloneable on Customer?", a: "Without the <code>Cloneable</code> marker interface, calling <code>super.clone()</code> throws <code>CloneNotSupportedException</code>." }
    ],
    partA: [
      {
        title: "1. Distinct Points (Point.java)",
        level: "Lab",
        requirements: ["Override toString() -> \"(x, y)\", equals() and hashCode().", "Count distinct points in a Point[] array using equals()."],
        expectedOutput: "5 points with 2 repeats → \"Distinct: 3\".",
        code: `import java.util.Objects;

class Point {
    private final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
    public String toString() { return "(" + x + ", " + y + ")"; }
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Point p)) return false;
        return x == p.x && y == p.y;
    }
    public int hashCode() { return Objects.hash(x, y); }

    public static void main(String[] args) {
        Point[] pts = { new Point(1,2), new Point(3,4), new Point(1,2), new Point(5,6), new Point(3,4) };
        int distinct = 0;
        for (int i = 0; i < pts.length; i++) {
            boolean seen = false;
            for (int j = 0; j < i; j++) if (pts[i].equals(pts[j])) { seen = true; break; }
            if (!seen) distinct++;
        }
        System.out.println("Distinct: " + distinct);
    }
}`
      },
      {
        title: "2. Duplicate Card Check (Card.java)",
        level: "Lab",
        requirements: ["Override toString() -> \"rank of suit\", equals() and hashCode().", "Add cards one by one checking earlier cards with equals()."],
        expectedOutput: "Second \"Ace of Spades\" → \"Duplicate found: Ace of Spades\".",
        code: `import java.util.Objects;

class Card {
    private final String rank, suit;
    Card(String rank, String suit) { this.rank = rank; this.suit = suit; }
    public String toString() { return rank + " of " + suit; }
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Card c)) return false;
        return Objects.equals(rank, c.rank) && Objects.equals(suit, c.suit);
    }
    public int hashCode() { return Objects.hash(rank, suit); }

    public static void main(String[] args) {
        Card[] incoming = { new Card("Ace","Spades"), new Card("Queen","Hearts"), new Card("Ace","Spades") };
        Card[] hand = new Card[incoming.length];
        int count = 0;
        for (Card c : incoming) {
            boolean dup = false;
            for (int i = 0; i < count; i++) if (hand[i].equals(c)) { dup = true; break; }
            if (dup) { System.out.println("Duplicate found: " + c); break; }
            hand[count++] = c;
        }
    }
}`
      },
      {
        title: "3. Fractions (Fraction.java)",
        level: "Advanced — Home",
        requirements: ["Reduce num/den by gcd in constructor.", "Override toString(), equals(), hashCode() using reduced terms."],
        expectedOutput: "new Fraction(2,4) prints \"1/2\" and equals new Fraction(1,2).",
        code: `import java.util.Objects;

class Fraction {
    private final int num, den;
    Fraction(int num, int den) {
        if (den == 0) throw new IllegalArgumentException("Denominator cannot be 0");
        int sign = den < 0 ? -1 : 1;
        int g = gcd(Math.abs(num), Math.abs(den));
        this.num = (num * sign) / g;
        this.den = Math.abs(den) / g;
    }
    private static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }
    public String toString() { return num + "/" + den; }
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Fraction f)) return false;
        return num == f.num && den == f.den;
    }
    public int hashCode() { return Objects.hash(num, den); }

    public static void main(String[] args) {
        Fraction f1 = new Fraction(1, 2), f2 = new Fraction(2, 4), f3 = new Fraction(3, 6);
        System.out.println(f2 + " equals " + f1 + "? " + f2.equals(f1));
        System.out.println(f3 + " equals " + f1 + "? " + f3.equals(f1));
    }
}`
      }
    ],
    supplementary: [
      "Make toString() also show whether the account is active.",
      "Add a method that returns a formatted, multi-line statement string for an account."
    ],
    dataset: "No external dataset. Two Account objects with the same accountNumber created in code.",
    applications: "Logging, searching, and storing objects properly in hash-based collections.",
    learningOutcome: "The student can make objects behave correctly for printing and comparison and can use nested classes. (CO1)",
    postLab: "Commit and tag lab-03. Verify equal account numbers report true and toString() is readable. (@Override introduced in Practical 7.)",
    rubrics: "Part A – 20%. Part B (80%): toString/equals/hashCode – 40%; nested class & clone – 25%; instanceof – 15%; naming & viva – 20%."
  },

  /* ------------------------- PRACTICAL 4 ------------------------- */
  {
    id: "p4",
    number: 4,
    gitTag: "lab-04",
    title: "Validation, Command Parsing & Statement Formatting",
    shortLabel: "Strings/Regex",
    co: "CO1",
    po: "PO1, PO2, PO3",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["String", "StringBuilder", "Pattern/Matcher", "Regex", "split()", "record"],
    relatedTopics: ["u3-t3", "u3-t4", "u3-t5"],
    aim: "Build MiniBank's validation and command-parsing layer using compiled regular expressions (mobile, email, PAN, IFSC), a TransactionType enum, a Command record, CommandParser.parse(), and StringBuilder-based StatementFormatter.",
    requirements: [
      "Create Validator with static compiled Pattern checks: isValidMobile, isValidEmail, isValidPan, isValidIfsc.",
      "Define enum TransactionType (DEPOSIT, WITHDRAW, TRANSFER) and record Command(TransactionType type, String accountNumber, long amount).",
      "Create CommandParser.parse(String line) splitting e.g. \"DEPOSIT AC0001 500\" into a Command.",
      "Create StatementFormatter.buildStatement(Account) using StringBuilder to assemble a multi-line statement.",
      "In main, test each validator with one valid & one invalid input, parse a sample command, and print its three parts."
    ],
    algorithm: [
      "<strong>Pre-compile Patterns once</strong> as <code>private static final Pattern</code> constants inside <code>Validator</code> (fast!).",
      "<strong>Guard against null</strong> inside each validator before calling <code>PATTERN.matcher(s).matches()</code>.",
      "<strong>Parse commands safely:</strong> Trim input, split by whitespace <code>\\\\s+</code>, validate length == 3, convert part[0] with <code>TransactionType.valueOf()</code> and part[2] with <code>Long.parseLong()</code>.",
      "<strong>Build statement</strong> with <code>StringBuilder.append()</code> for zero wasteful intermediate Strings."
    ],
    files: [
      {
        name: "Validator.java",
        code: `import java.util.regex.Pattern;

public class Validator {
    private static final Pattern MOBILE = Pattern.compile("^[6-9][0-9]{9}$");
    private static final Pattern EMAIL  = Pattern.compile("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,}$");
    private static final Pattern PAN    = Pattern.compile("^[A-Z]{5}[0-9]{4}[A-Z]$");
    private static final Pattern IFSC   = Pattern.compile("^[A-Z]{4}0[A-Z0-9]{6}$");
    private static final Pattern AMOUNT = Pattern.compile("^[1-9][0-9]*$");

    public static boolean isValidMobile(String s) { return s != null && MOBILE.matcher(s).matches(); }
    public static boolean isValidEmail(String s)  { return s != null && EMAIL.matcher(s).matches(); }
    public static boolean isValidPan(String s)    { return s != null && PAN.matcher(s).matches(); }
    public static boolean isValidIfsc(String s)   { return s != null && IFSC.matcher(s).matches(); }
    public static boolean isValidAmount(String s) { return s != null && AMOUNT.matcher(s).matches(); }
}`
      },
      {
        name: "CommandParser.java",
        code: `enum TransactionType { DEPOSIT, WITHDRAW, TRANSFER }

record Command(TransactionType type, String accountNumber, long amount) {}

public class CommandParser {
    public static Command parse(String line) {
        if (line == null || line.isBlank()) {
            throw new IllegalArgumentException("Command line cannot be empty");
        }
        String[] parts = line.trim().split("\\\\s+");
        if (parts.length != 3) {
            throw new IllegalArgumentException("Expected 3 parts: <TYPE> <ACC> <AMOUNT>");
        }
        TransactionType type = TransactionType.valueOf(parts[0].toUpperCase());
        String accNo = parts[1].toUpperCase();
        long amount = Long.parseLong(parts[2]);
        return new Command(type, accNo, amount);
    }
}`
      },
      {
        name: "StatementFormatter.java",
        code: `public class StatementFormatter {
    public static String buildStatement(String accNo, String owner, long balance) {
        StringBuilder sb = new StringBuilder();
        sb.append("+-----------------------------------+\\n");
        sb.append("|      MINIBANK ACCOUNT STATEMENT   |\\n");
        sb.append("+-----------------------------------+\\n");
        sb.append("Account No : ").append(accNo).append("\\n");
        sb.append("Owner      : ").append(owner).append("\\n");
        sb.append("Balance    : Rs. ").append(balance).append("\\n");
        sb.append("+-----------------------------------+");
        return sb.toString();
    }
}`
      },
      {
        name: "Lab04Main.java",
        code: `public class Lab04Main {
    public static void main(String[] args) {
        System.out.println("Mobile valid : " + Validator.isValidMobile("9876543210") + " | invalid: " + Validator.isValidMobile("12345"));
        System.out.println("Email  valid : " + Validator.isValidEmail("abc@xyz.com") + " | invalid: " + Validator.isValidEmail("bad@"));
        System.out.println("PAN    valid : " + Validator.isValidPan("ABCDE1234F")   + " | invalid: " + Validator.isValidPan("12345"));
        System.out.println("IFSC   valid : " + Validator.isValidIfsc("SBIN0001234") + " | invalid: " + Validator.isValidIfsc("SBIN1001234"));

        Command cmd = CommandParser.parse("DEPOSIT AC0001 500");
        System.out.println("Parsed -> type=" + cmd.type() + ", accountNumber=" + cmd.accountNumber() + ", amount=" + cmd.amount());
        System.out.println(StatementFormatter.buildStatement("AC0001", "Riya", 4500));
    }
}`
      }
    ],
    sampleInput: `Validator: "9876543210" / "12345"
CommandParser: "DEPOSIT AC0001 500"`,
    expectedOutput: `Mobile valid : true | invalid: false
Email  valid : true | invalid: false
PAN    valid : true | invalid: false
IFSC   valid : true | invalid: false
Parsed -> type=DEPOSIT, accountNumber=AC0001, amount=500
+-----------------------------------+
|      MINIBANK ACCOUNT STATEMENT   |
+-----------------------------------+
Account No : AC0001
Owner      : Riya
Balance    : Rs. 4500
+-----------------------------------+`,
    walkthrough: [
      { title: "static final Pattern", text: "Regex compilation is expensive; compiling once as constants avoids re-parsing the pattern on every validation call." },
      { title: "Boundary validation", text: "Catching bad phone/PAN/command syntax early prevents corrupt data from ever reaching Account logic." },
      { title: "StringBuilder", text: "Assembles multi-line statements in a single mutable buffer without creating temporary immutable String copies." }
    ],
    commonMistakes: [
      { title: "Single backslash in Java regex string", fix: "Use double backslashes (\\\\d, \\\\s+, \\\\.) inside Java string literals so regex receives \\d, \\s+, \\.." },
      { title: "Forgetting ^ and $ anchors", fix: "Without anchors, find() accepts junk prefixes/suffixes; always use anchors + matcher.matches()." }
    ],
    viva: [
      { q: "What is the difference between String, StringBuilder and StringBuffer, and when is each preferred?", a: "<code>String</code> is immutable (best for fixed text/keys). <code>StringBuffer</code> is mutable and synchronized/thread-safe (shared across threads). <code>StringBuilder</code> is mutable and unsynchronized (fastest for single-thread assembly)." },
      { q: "What does the regular expression [6-9][0-9]{9} match, and why use anchors?", a: "A 10-digit Indian mobile number starting with 6–9 followed by 9 digits. Anchors <code>^...$</code> ensure the entire input matches with no extra characters before or after." },
      { q: "Why should input be validated at the boundary before it is used?", a: "To prevent invalid, malformed, or malicious input from corrupting state, triggering deep runtime crashes, or bypassing business rules." },
      { q: "What is the difference between Pattern.matcher(s).matches() and .find()?", a: "<code>matches()</code> checks the entire input string; <code>find()</code> searches for any matching substring inside the input." }
    ],
    partA: [
      {
        title: "1. Password Strength (PasswordChecker.java)",
        level: "Lab",
        requirements: ["Check 4 rules: length >= 8, uppercase letter, digit, special character.", "Return Weak (0-1), Medium (2-3), or Strong (4)."],
        expectedOutput: "\"abc\" → Weak; \"Abcd1234!\" → Strong.",
        code: `public class PasswordChecker {
    public static String strength(String pw) {
        int score = 0;
        if (pw.length() >= 8) score++;
        if (pw.matches(".*[A-Z].*")) score++;
        if (pw.matches(".*[0-9].*")) score++;
        if (pw.matches(".*[^A-Za-z0-9].*")) score++;
        return switch (score) {
            case 4    -> "Strong";
            case 2, 3 -> "Medium";
            default   -> "Weak";
        };
    }
    public static void main(String[] args) {
        for (String p : new String[]{"abc", "Hello123", "Abcd1234!"}) {
            System.out.println(p + " -> " + strength(p));
        }
    }
}`
      },
      {
        title: "2. Chat-Log Filter (ChatFilter.java)",
        level: "Lab",
        requirements: ["Split log lines using split(\" \", 3); skip lines without 3 parts.", "Match keyword case-insensitively and append to StringBuilder."],
        expectedOutput: "Keyword \"hello\" over 3 lines (1 malformed) → \"Matches: 1\" + line.",
        code: `import java.util.Scanner;

public class ChatFilter {
    public static void main(String[] args) {
        String[] logs = {
            "10:05 alice Hello there",
            "MALFORMED_LINE",
            "10:07 bob How are you?"
        };
        Scanner sc = new Scanner(System.in);
        System.out.print("Keyword: ");
        String kw = sc.nextLine().toLowerCase();

        int matches = 0;
        StringBuilder report = new StringBuilder();
        for (String line : logs) {
            String[] parts = line.split(" ", 3);
            if (parts.length < 3) continue;
            if (parts[2].toLowerCase().contains(kw)) {
                matches++;
                report.append(parts[0]).append(" ").append(parts[1]).append(": ").append(parts[2]).append("\\n");
            }
        }
        System.out.println("Matches: " + matches);
        System.out.print(report);
        sc.close();
    }
}`
      },
      {
        title: "3. Template Filler (TemplateFiller.java)",
        level: "Advanced — Home",
        requirements: ["Compile Pattern for \\\\{(\\\\w+)\\\\}.", "Replace each placeholder with matching value from parallel arrays, or [?] if missing."],
        expectedOutput: "Unsupplied {date} becomes [?].",
        code: `import java.util.regex.*;

public class TemplateFiller {
    public static void main(String[] args) {
        String template = "Dear {name}, order {id} ships {date}.";
        String[] names  = {"name", "id"};
        String[] values = {"Riya", "A07"};

        Matcher m = Pattern.compile("\\\\{(\\\\w+)\\\\}").matcher(template);
        StringBuilder out = new StringBuilder();
        while (m.find()) {
            String key = m.group(1);
            String replacement = "[?]";
            for (int i = 0; i < names.length; i++) {
                if (names[i].equals(key)) { replacement = values[i]; break; }
            }
            m.appendReplacement(out, Matcher.quoteReplacement(replacement));
        }
        m.appendTail(out);
        System.out.println(out);
    }
}`
      }
    ],
    supplementary: [
      "Add isValidAmount(String) that accepts only positive whole numbers.",
      "Make parse() report an error when the line has the wrong number of parts."
    ],
    dataset: "Test strings supplied in code: \"9876543210\", \"abc@xyz.com\", \"DEPOSIT AC0001 500\".",
    applications: "Form validation, command interpreters, and data-cleaning routines.",
    learningOutcome: "The student can validate and parse text input reliably using strings and regular expressions. (CO1)",
    postLab: "Commit and tag lab-04. Confirm validators return true/false accurately and parse() returns the correct Command.",
    rubrics: "Part A – 20%. Part B (80%): Regex validators – 35%; Command record & parser – 30%; StringBuilder statement – 15%; naming & viva – 20%."
  },

  /* ------------------------- PRACTICAL 5 ------------------------- */
  {
    id: "p5",
    number: 5,
    gitTag: "lab-05",
    title: "Abstract Account Hierarchy & Run-time Polymorphism",
    shortLabel: "Polymorphism",
    co: "CO1, CO2",
    po: "PO1, PO2, PO3",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["Inheritance", "abstract class", "Overriding", "Polymorphism", "super", "instanceof"],
    relatedTopics: ["u4-t1", "u4-t2", "u4-t4", "u4-t5"],
    aim: "Make Account an abstract class and create SavingsAccount, CurrentAccount, and FixedDepositAccount subclasses, demonstrating run-time polymorphism over an Account[] array and pattern-matching instanceof.",
    requirements: [
      "Make Account abstract with abstract double interestRate() and abstract boolean canWithdraw(long amount).",
      "SavingsAccount extends Account (long minBalance): interestRate() returns 4.0; canWithdraw keeps balance >= minBalance.",
      "CurrentAccount extends Account (long overdraftLimit): interestRate() returns 0.0; canWithdraw allows balance >= -overdraftLimit.",
      "FixedDepositAccount extends Account: interestRate() returns 7.0; canWithdraw returns false (locked).",
      "Call super(...) from each subclass constructor to initialize inherited fields.",
      "Loop an Account[] holding all three subtypes calling interestRate() (polymorphism); use pattern instanceof to handle one type specially."
    ],
    algorithm: [
      "<strong>Declare abstract Account</strong> with protected balance (or getter), shared constructor, abstract <code>interestRate()</code> &amp; <code>canWithdraw(long)</code>, plus concrete <code>withdraw(long)</code> calling <code>canWithdraw()</code>!",
      "<strong>Extend Account</strong> in 3 subclasses calling <code>super(owner, opening)</code> first.",
      "<strong>In main()</strong>, create <code>Account[] accounts = { new SavingsAccount(...), new CurrentAccount(...), new FixedDepositAccount(...) }</code>.",
      "<strong>Iterate polymorphically</strong> calling <code>a.interestRate()</code> and use <code>if (a instanceof FixedDepositAccount fd)</code> for FD-specific handling."
    ],
    files: [
      {
        name: "AccountHierarchy.java",
        code: `abstract class Account {
    private static long counter = 0;
    private final String accountNumber;
    private final String ownerName;
    protected long balance;

    public Account(String ownerName, long openingBalance) {
        this.accountNumber = String.format("AC%04d", ++counter);
        this.ownerName = ownerName;
        this.balance = openingBalance;
    }

    public abstract double interestRate();
    public abstract boolean canWithdraw(long amount);

    public double monthlyInterest() {
        return balance * (interestRate() / 100.0) / 12.0;
    }

    public boolean withdraw(long amount) {
        if (amount <= 0 || !canWithdraw(amount)) return false;
        balance -= amount;
        return true;
    }

    public String getAccountNumber() { return accountNumber; }
    public String getOwnerName()     { return ownerName; }
    public long getBalance()         { return balance; }
}

class SavingsAccount extends Account {
    private final long minBalance;
    public SavingsAccount(String owner, long opening, long minBalance) {
        super(owner, opening);
        this.minBalance = minBalance;
    }
    public double interestRate() { return 4.0; }
    public boolean canWithdraw(long amount) { return (balance - amount) >= minBalance; }
    public long getMinBalance() { return minBalance; }
}

class CurrentAccount extends Account {
    private final long overdraftLimit;
    public CurrentAccount(String owner, long opening, long overdraftLimit) {
        super(owner, opening);
        this.overdraftLimit = overdraftLimit;
    }
    public double interestRate() { return 0.0; }
    public boolean canWithdraw(long amount) { return (balance - amount) >= -overdraftLimit; }
}

class FixedDepositAccount extends Account {
    public FixedDepositAccount(String owner, long opening) {
        super(owner, opening);
    }
    public double interestRate() { return 7.0; }
    public boolean canWithdraw(long amount) { return false; } // locked deposit
}`
      },
      {
        name: "Lab05Main.java",
        code: `public class Lab05Main {
    public static void main(String[] args) {
        Account[] accounts = {
            new SavingsAccount("Riya", 5000, 1000),
            new CurrentAccount("Aarav", 2000, 5000),
            new FixedDepositAccount("Diya", 50000)
        };

        for (Account acc : accounts) {
            System.out.printf("%s | %-20s | Rate: %.1f%% | Can withdraw 4500? %b%n",
                acc.getAccountNumber(), acc.getClass().getSimpleName(),
                acc.interestRate(), acc.canWithdraw(4500));

            // Pattern matching instanceof (JDK 16+)
            if (acc instanceof FixedDepositAccount fd) {
                System.out.println("   -> Note: FD for " + fd.getOwnerName() + " is locked until maturity.");
            }
        }
    }
}`
      }
    ],
    sampleInput: `// In code: SavingsAccount, CurrentAccount, FixedDepositAccount in Account[]`,
    expectedOutput: `AC0001 | SavingsAccount       | Rate: 4.0% | Can withdraw 4500? false
AC0002 | CurrentAccount       | Rate: 0.0% | Can withdraw 4500? true
AC0003 | FixedDepositAccount  | Rate: 7.0% | Can withdraw 4500? false
   -> Note: FD for Diya is locked until maturity.`,
    walkthrough: [
      { title: "abstract class Account", text: "Prevents meaningless generic Account instances while reusing shared fields and withdraw() logic across all subtypes." },
      { title: "Dynamic method dispatch", text: "The loop variable is typed Account, yet JVM selects Savings/Current/FD's interestRate() at runtime based on the actual object!" },
      { title: "super(owner, opening)", text: "Initializes inherited final accountNumber and ownerName before subclass fields run." },
      { title: "Pattern instanceof", text: "Combines type check and safe cast in a single readable line." }
    ],
    commonMistakes: [
      { title: "Trying new Account(...)", fix: "Abstract classes cannot be instantiated directly — create a concrete subclass instead." },
      { title: "Omitting super(...) call", fix: "Because Account has no no-arg constructor, omitting super(...) in a subclass causes a compile error." }
    ],
    viva: [
      { q: "What is the difference between an abstract class and a concrete class?", a: "An abstract class cannot be instantiated and may contain body-less abstract methods meant to be overridden; a concrete class has full implementations and can be instantiated." },
      { q: "What is dynamic method dispatch (run-time polymorphism)?", a: "When a superclass reference points to a subclass object, the JVM chooses which overridden instance method to execute at <strong>runtime</strong> based on the actual object type." },
      { q: "What does the super keyword do in a subclass constructor?", a: "It invokes the immediate superclass constructor (must be line 1) to initialize inherited fields before the subclass constructor executes." },
      { q: "Why does SavingsAccount return false for withdraw(4500) when balance is 5000?", a: "5000 - 4500 = 500, which violates <code>minBalance = 1000</code>." }
    ],
    partA: [
      {
        title: "1. Shape Areas (ShapeDemo.java)",
        level: "Lab",
        requirements: ["abstract Shape with abstract area(); Circle, Rectangle, Triangle.", "Loop Shape[] once to print each area, running total, and largest."],
        expectedOutput: "Prints each shape area, total area, and largest shape.",
        code: `abstract class Shape { abstract double area(); }
class Circle extends Shape {
    double r; Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
}
class Rectangle extends Shape {
    double w, h; Rectangle(double w, double h) { this.w = w; this.h = h; }
    double area() { return w * h; }
}
class Triangle extends Shape {
    double b, h; Triangle(double b, double h) { this.b = b; this.h = h; }
    double area() { return 0.5 * b * h; }
}
public class ShapeDemo {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(3), new Rectangle(4, 5), new Triangle(6, 4) };
        double total = 0; Shape largest = shapes[0];
        for (Shape s : shapes) {
            double a = s.area();
            System.out.printf("%s: %.2f%n", s.getClass().getSimpleName(), a);
            total += a;
            if (a > largest.area()) largest = s;
        }
        System.out.printf("Total: %.2f | Largest: %s%n", total, largest.getClass().getSimpleName());
    }
}`
      },
      {
        title: "2. Payroll (PayrollDemo.java)",
        level: "Lab",
        requirements: ["abstract Employee with abstract monthlySalary(); FullTime, PartTime, Intern calling super.", "Loop mixed array printing total; use instanceof to add note for interns."],
        expectedOutput: "Prints each salary, total, and an intern note.",
        code: `abstract class Employee {
    String name, id;
    Employee(String name, String id) { this.name = name; this.id = id; }
    abstract double monthlySalary();
}
class FullTime extends Employee {
    double fixed; FullTime(String n, String id, double f) { super(n, id); fixed = f; }
    double monthlySalary() { return fixed; }
}
class PartTime extends Employee {
    double hours, rate; PartTime(String n, String id, double h, double r) { super(n, id); hours = h; rate = r; }
    double monthlySalary() { return hours * rate; }
}
class Intern extends Employee {
    double stipend; Intern(String n, String id, double s) { super(n, id); stipend = s; }
    double monthlySalary() { return stipend; }
}
public class PayrollDemo {
    public static void main(String[] args) {
        Employee[] staff = { new FullTime("Riya","E1",60000), new PartTime("Aarav","E2",40,500), new Intern("Diya","E3",15000) };
        double total = 0;
        for (Employee e : staff) {
            double s = e.monthlySalary();
            total += s;
            System.out.print(e.name + ": Rs. " + s);
            if (e instanceof Intern) System.out.print(" (Intern stipend — no bonus)");
            System.out.println();
        }
        System.out.println("Total payroll: Rs. " + total);
    }
}`
      },
      {
        title: "3. Media Late Fee Engine (MediaFeeDemo.java)",
        level: "Advanced — Home",
        requirements: ["Design abstract Media hierarchy (Book, DVD, Magazine) with different lateFee(int days) rules and total a returned batch."],
        expectedOutput: "Each media item prints its late fee and total for the batch.",
        code: `abstract class Media {
    String title; Media(String title) { this.title = title; }
    abstract double lateFee(int daysLate);
}
class Book extends Media { Book(String t) { super(t); } double lateFee(int d) { return d * 5; } }
class DVD extends Media  { DVD(String t)  { super(t); } double lateFee(int d) { return d * 20; } }
public class MediaFeeDemo {
    public static void main(String[] args) {
        Media[] batch = { new Book("Java Complete Ref"), new DVD("Inception") };
        double total = 0;
        for (Media m : batch) { double f = m.lateFee(3); total += f; System.out.println(m.title + ": Rs. " + f); }
        System.out.println("Total late fees: Rs. " + total);
    }
}`
      }
    ],
    supplementary: [
      "Add monthlyInterest() in Account using interestRate() and balance.",
      "Override canWithdraw() in FixedDepositAccount to allow withdrawal after a maturity date."
    ],
    dataset: "No external dataset. One object of each account type created in code.",
    applications: "Type hierarchies (account types, employee types, shape types).",
    learningOutcome: "The student can design a class hierarchy and use polymorphism to write extensible code. (CO1, CO2)",
    postLab: "Commit and tag lab-05. Confirm calling interestRate() on Account[] prints the right rate for each subtype.",
    rubrics: "Part A – 20%. Part B (80%): Abstract base & subclasses – 40%; polymorphic behavior – 25%; super & instanceof – 15%; naming & viva – 20%."
  },

  /* ------------------------- PRACTICAL 6 ------------------------- */
  {
    id: "p6",
    number: 6,
    gitTag: "lab-06",
    title: "Interfaces, Lambdas, Packages & Runnable JAR",
    shortLabel: "Interfaces/JAR",
    co: "CO2",
    po: "PO1, PO3, PSO2",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["interface", "default method", "Functional Interface", "Lambda", "Marker", "Packages", "JAR"],
    relatedTopics: ["u4-t6", "u4-t7"],
    aim: "Express MiniBank account capabilities as interfaces (Transactable, InterestBearing, functional WithdrawRule, marker Premium), organize code into model/util/service packages with a static import, and build a runnable JAR.",
    requirements: [
      "Create interface Transactable (void deposit(long), boolean withdraw(long)); make Account implement it.",
      "Create interface InterestBearing with default double yearlyInterest() using interestRate() and balance.",
      "Create functional interface WithdrawRule (boolean allow(Account, long)); use it twice in main: anonymous class and lambda.",
      "Create marker interface Premium (no methods).",
      "Move classes into model, util, and service packages with proper imports and one static import.",
      "Build a runnable JAR with MANIFEST.MF specifying Main-Class and run with java -jar minibank.jar."
    ],
    algorithm: [
      "<strong>Create package folders:</strong> <code>src/model</code>, <code>src/util</code>, <code>src/service</code>.",
      "<strong>Define interfaces in <code>model</code>:</strong> <code>Transactable</code>, <code>InterestBearing</code> (with default method), <code>WithdrawRule</code> (single abstract method), and empty marker <code>Premium</code>.",
      "<strong>Use static import</strong> in <code>MiniBank</code> (e.g., <code>import static util.Validator.isValidAmount;</code>).",
      "<strong>Test WithdrawRule twice:</strong> first via anonymous inner class, then via concise lambda expression.",
      "<strong>Package JAR:</strong> Compile with <code>javac -d out ...</code>, create <code>MANIFEST.MF</code>, run <code>jar cfm minibank.jar MANIFEST.MF -C out .</code>, execute <code>java -jar minibank.jar</code>."
    ],
    files: [
      {
        name: "model/Interfaces.java",
        code: `package model;

public interface Transactable {
    void deposit(long amount);
    boolean withdraw(long amount);
}

interface InterestBearing {
    double interestRate();
    long getBalance();

    // JDK 8 default method: shared formula for all interest-bearing accounts!
    default double yearlyInterest() {
        return getBalance() * interestRate() / 100.0;
    }
}

// Single abstract method -> can be implemented as anonymous class OR lambda!
interface WithdrawRule {
    boolean allow(long balance, long amount);
}

// Marker interface (0 methods) tagging VIP accounts
interface Premium {}`
      },
      {
        name: "service/Lab06Main.java",
        code: `package service;

import static java.lang.Math.max; // static import demo

@FunctionalInterface
interface WithdrawRule {
    boolean allow(long balance, long amount);
}

interface Premium {}

public class Lab06Main {
    public static void main(String[] args) {
        // 1. Anonymous inner class
        WithdrawRule anonRule = new WithdrawRule() {
            public boolean allow(long balance, long amount) {
                return amount > 0 && amount <= max(0, balance - 1000);
            }
        };

        // 2. Concise Lambda expression
        WithdrawRule lambdaRule = (bal, amt) -> amt > 0 && amt <= max(0, bal - 1000);

        System.out.println("Anon class allow(5000, 3000): " + anonRule.allow(5000, 3000));
        System.out.println("Lambda     allow(5000, 3000): " + lambdaRule.allow(5000, 3000));
        System.out.println("Lambda     allow(5000, 4500): " + lambdaRule.allow(5000, 4500));
    }
}`
      },
      {
        name: "Build-JAR.sh",
        code: `# 1. Compile all packages into out/
javac -d out src/model/*.java src/util/*.java src/service/*.java

# 2. Create MANIFEST.MF (MUST end with a trailing blank line!)
echo "Main-Class: service.MiniBank" > MANIFEST.MF

# 3. Build runnable JAR
jar cfm minibank.jar MANIFEST.MF -C out .

# 4. Run anywhere
java -jar minibank.jar`
      }
    ],
    sampleInput: `WithdrawRule with (balance=5000, amount=3000) and (5000, 4500); run java -jar minibank.jar`,
    expectedOutput: `Anon class allow(5000, 3000): true
Lambda     allow(5000, 3000): true
Lambda     allow(5000, 4500): false
$ java -jar minibank.jar
(Launches MiniBank menu from Practical 1)`,
    walkthrough: [
      { title: "default yearlyInterest()", text: "Provides reusable concrete logic right inside the interface without forcing every implementing class to copy the formula." },
      { title: "Anonymous vs Lambda", text: "Both implement the exact same functional interface contract; lambdas remove boilerplate while keeping identical behavior." },
      { title: "import static", text: "Imports static utility methods so callers write isValidMobile(...) cleanly without repeating Validator." },
      { title: "MANIFEST.MF Main-Class", text: "Tells java -jar which fully-qualified class (package.ClassName) holds main()." }
    ],
    commonMistakes: [
      { title: "Missing trailing newline in MANIFEST.MF", fix: "JAR silently ignores the last line of MANIFEST.MF if it doesn't end with a newline! Always leave a blank line at the end." },
      { title: "Forgetting public on interface implementations", fix: "Interface methods are implicitly public; omitting public in the implementing class fails with 'weaker access privileges'." }
    ],
    viva: [
      { q: "What is the difference between an interface and an abstract class?", a: "Abstract classes can hold mutable instance state, constructors, and any access modifier (single inheritance). Interfaces hold <code>public static final</code> constants and pure contracts (plus default/static/private helpers) and support <strong>multiple inheritance</strong>." },
      { q: "What is a functional interface, and how does a lambda use it?", a: "An interface with <strong>exactly one abstract method</strong>. A lambda expression supplies the inline implementation body of that single method without writing a named or anonymous class." },
      { q: "Why is a default method useful in an interface?", a: "It lets you add new concrete methods to an existing interface without breaking backward compatibility for classes that already implement it." },
      { q: "What is a static import?", a: "<code>import static pkg.Class.member;</code> lets you use static constants/methods directly by name without qualifying with the class name." }
    ],
    partA: [
      {
        title: "1. Remote Control (RemoteDemo.java)",
        level: "Lab",
        requirements: ["Switchable interface with on(), off(), default toggle(); Fan & Light implement it.", "Add functional interface deciding if device may turn on at hour; pass anonymous class & lambda."],
        expectedOutput: "Toggles Fan and Light; checks schedule via anonymous class and lambda.",
        code: `interface Switchable {
    void on(); void off();
    default void toggle() { System.out.print("Toggle -> "); on(); }
}
@FunctionalInterface interface PowerPolicy { boolean canTurnOn(Switchable d, int hour); }
class Fan implements Switchable { public void on() { System.out.println("Fan ON"); } public void off() { System.out.println("Fan OFF"); } }
class Light implements Switchable { public void on() { System.out.println("Light ON"); } public void off() { System.out.println("Light OFF"); } }
public class RemoteDemo {
    public static void main(String[] args) {
        Switchable[] devices = { new Fan(), new Light() };
        PowerPolicy anon = new PowerPolicy() { public boolean canTurnOn(Switchable d, int h) { return h >= 6; } };
        PowerPolicy lam  = (d, h) -> h >= 6 && h <= 22;
        for (Switchable s : devices) if (anon.canTurnOn(s, 18) && lam.canTurnOn(s, 18)) s.toggle();
    }
}`
      },
      {
        title: "2. Notification Senders (NotifyDemo.java)",
        level: "Lab",
        requirements: ["Functional interface Notifier(send(String)) with email & SMS lambdas.", "Marker interface Urgent: send twice if marked urgent."],
        expectedOutput: "Broadcasts message; sends twice for Urgent senders.",
        code: `@FunctionalInterface interface Notifier { void send(String msg); }
interface Urgent {}
class UrgentSms implements Notifier, Urgent { public void send(String m) { System.out.println("SMS: " + m); } }
public class NotifyDemo {
    public static void main(String[] args) {
        Notifier[] list = { m -> System.out.println("Email: " + m), new UrgentSms() };
        for (Notifier n : list) {
            n.send("Server alert!");
            if (n instanceof Urgent) n.send("Server alert! (URGENT REPEAT)");
        }
    }
}`
      },
      {
        title: "3. Discount Engine (DiscountDemo.java)",
        level: "Advanced — Home",
        requirements: ["Model discount rules as lambdas picked at runtime and applied to prices; package & build runnable JAR."],
        expectedOutput: "Applies chosen lambda rule to each price in the array.",
        code: `import java.util.*;
@FunctionalInterface interface DiscountRule { double apply(double price); }
public class DiscountDemo {
    public static void main(String[] args) {
        double[] prices = {1000, 2500, 4000};
        DiscountRule rule = p -> p > 2000 ? p * 0.85 : p * 0.95; // 15% off > 2000
        for (double p : prices) System.out.println(p + " -> " + rule.apply(p));
    }
}`
      }
    ],
    supplementary: [
      "Add a second default method to InterestBearing and call it from main.",
      "Add a static import for the Validator methods and use them without the class name."
    ],
    dataset: "No external dataset.",
    applications: "Modular, maintainable codebases and plug-in architectures.",
    learningOutcome: "The student can design interface-based code, organize it into packages, and produce a runnable build artifact. (CO2)",
    postLab: "Commit and tag lab-06. Confirm project compiles in packages and java -jar runs the program.",
    rubrics: "Part A – 20%. Part B (80%): Interfaces (incl. functional/marker) – 35%; packages & static import – 25%; runnable JAR – 20%; naming & viva – 20%."
  },

  /* ------------------------- PRACTICAL 7 ------------------------- */
  {
    id: "p7",
    number: 7,
    gitTag: "lab-07",
    title: "Custom Annotations & Reflection Validator",
    shortLabel: "Annotations",
    co: "CO1, CO2",
    po: "PO2, PO3, PSO2",
    milestone: null,
    tools: "JDK 17+, GitHub Codespaces (or local IDE), command line, git",
    hours: "2 hrs impl • ~2.5 hrs total",
    conceptTags: ["@Override", "@FunctionalInterface", "@Retention", "@Target", "Reflection", "Field"],
    relatedTopics: ["u4-t3", "u4-t8"],
    aim: "Add @Override and @FunctionalInterface standard annotations, define custom annotations (@Id, @Positive, @MaxLength) in model.annotation, and build a reflection-based AnnotationValidator.validate(Object) to detect invalid objects automatically.",
    requirements: [
      "Add @Override above every overridden method (toString, equals, hashCode, subclass methods) and @FunctionalInterface above WithdrawRule.",
      "In model.annotation, define @Id (marker, FIELD, RUNTIME), @Positive(message default \"must be > 0\"), and @MaxLength(int value).",
      "Place @Id on Account.accountNumber and @Positive on Account.balance.",
      "Create AnnotationValidator.validate(Object) using getDeclaredFields(), isAnnotationPresent(), setAccessible(true), and field.get(obj).",
      "In main, create an Account with balance -100 and print validation errors returned as String[]."
    ],
    algorithm: [
      "<strong>Meta-annotate all 3 custom annotations</strong> with <code>@Target(ElementType.FIELD)</code> and <code>@Retention(RetentionPolicy.RUNTIME)</code>.",
      "<strong>Annotate Account fields:</strong> <code>@Id private final String accountNumber;</code>, <code>@MaxLength(20) private String ownerName;</code>, <code>@Positive private long balance;</code>.",
      "<strong>In AnnotationValidator.validate(Object obj):</strong> Iterate <code>obj.getClass().getDeclaredFields()</code>, call <code>f.setAccessible(true)</code>, inspect <code>@Positive</code> (if Number &lt;= 0 add message) and <code>@MaxLength</code> (if String length &gt; value add message).",
      "<strong>Return String[]</strong> using <code>errors.toArray(new String[0])</code>."
    ],
    files: [
      {
        name: "model/annotation/Annotations.java",
        code: `package model.annotation;

import java.lang.annotation.*;

@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Id {}

@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
@interface Positive {
    String message() default "must be > 0";
}

@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
@interface MaxLength {
    int value();
}`
      },
      {
        name: "util/AnnotationValidator.java",
        code: `package util;

import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

@Target(ElementType.FIELD) @Retention(RetentionPolicy.RUNTIME) @interface Id {}
@Target(ElementType.FIELD) @Retention(RetentionPolicy.RUNTIME) @interface Positive {
    String message() default "must be > 0";
}
@Target(ElementType.FIELD) @Retention(RetentionPolicy.RUNTIME) @interface MaxLength {
    int value();
}

class ValidatedAccount {
    @Id
    private final String accountNumber;
    @MaxLength(10)
    private final String ownerName;
    @Positive
    private final long balance;

    ValidatedAccount(String accNo, String owner, long balance) {
        this.accountNumber = accNo;
        this.ownerName = owner;
        this.balance = balance;
    }
}

public class AnnotationValidator {
    public static String[] validate(Object obj) {
        List<String> errors = new ArrayList<>();
        for (Field field : obj.getClass().getDeclaredFields()) {
            field.setAccessible(true);
            try {
                Object val = field.get(obj);
                if (field.isAnnotationPresent(Positive.class) && val instanceof Number n) {
                    if (n.doubleValue() <= 0) {
                        Positive ann = field.getAnnotation(Positive.class);
                        errors.add(ann.message());
                    }
                }
                if (field.isAnnotationPresent(MaxLength.class) && val instanceof String s) {
                    int max = field.getAnnotation(MaxLength.class).value();
                    if (s.length() > max) {
                        errors.add(field.getName() + " exceeds max length " + max);
                    }
                }
            } catch (IllegalAccessException e) {
                throw new RuntimeException(e);
            }
        }
        return errors.toArray(new String[0]);
    }

    public static void main(String[] args) {
        ValidatedAccount bad = new ValidatedAccount("AC0001", "Riya", -100);
        ValidatedAccount ok  = new ValidatedAccount("AC0002", "Aarav", 5000);
        System.out.println("Bad errors: " + Arrays.toString(validate(bad)));
        System.out.println("OK  errors: " + Arrays.toString(validate(ok)));
    }
}`
      }
    ],
    sampleInput: `ValidatedAccount("AC0001", "Riya", -100) and ValidatedAccount("AC0002", "Aarav", 5000)`,
    expectedOutput: `Bad errors: [must be > 0]
OK  errors: []`,
    walkthrough: [
      { title: "@Retention(RUNTIME)", text: "Ensures JVM keeps annotations loaded at runtime so reflection can inspect them." },
      { title: "@Target(FIELD)", text: "Prevents accidentally placing @Id or @Positive on a method or class." },
      { title: "getDeclaredFields() + setAccessible(true)", text: "Discovers private fields declared on Account and temporarily allows reading their value." },
      { title: "Zero coupling", text: "validate(Object) works on ANY class — Account, Customer, SignupForm — without knowing its type at compile time!" }
    ],
    commonMistakes: [
      { title: "Forgetting @Retention(RetentionPolicy.RUNTIME)", fix: "Default retention is CLASS, which makes isAnnotationPresent() silently return false at runtime!" },
      { title: "Using getFields() instead of getDeclaredFields()", fix: "getFields() skips private fields, so @Positive on private balance would never be seen." }
    ],
    viva: [
      { q: "What are the meta-annotations @Retention and @Target used for?", a: "<code>@Retention</code> sets annotation lifetime (SOURCE, CLASS, or RUNTIME). <code>@Target</code> restricts which program elements (FIELD, METHOD, TYPE, etc.) can carry the annotation." },
      { q: "What is reflection, and what does getDeclaredFields() return?", a: "Reflection lets a running Java program inspect classes, fields, annotations, and methods dynamically. <code>getDeclaredFields()</code> returns all fields declared directly in that class (including <code>private</code>), excluding inherited ones." },
      { q: "How do annotations plus reflection let a framework validate any object?", a: "Developers mark fields declaratively (e.g., <code>@Positive</code>, <code>@Id</code>); the framework scans any object's fields via reflection at runtime and applies matching rules generically (how JUnit, Spring, and Hibernate work)." },
      { q: "What does @Override guard against?", a: "It makes the compiler verify you genuinely overrode a superclass/interface method — catching typos like <code>equal(Object)</code> instantly!" }
    ],
    partA: [
      {
        title: "1. Form Validator (@NotBlank & @MaxLength)",
        level: "Lab",
        requirements: ["Define @NotBlank and @MaxLength(int) for fields and annotate SignupForm.", "Use reflection to return list of validation errors."],
        expectedOutput: "Reports blank username and overly long bio.",
        code: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

@Target(ElementType.FIELD) @Retention(RetentionPolicy.RUNTIME) @interface NotBlank {}
@Target(ElementType.FIELD) @Retention(RetentionPolicy.RUNTIME) @interface MaxLen { int value(); }

class SignupForm {
    @NotBlank String username = "  ";
    @MaxLen(5) String code = "ABCDEFG";
}
public class FormValidator {
    public static void main(String[] args) throws Exception {
        SignupForm f = new SignupForm();
        List<String> errs = new ArrayList<>();
        for (Field fld : f.getClass().getDeclaredFields()) {
            fld.setAccessible(true);
            String v = (String) fld.get(f);
            if (fld.isAnnotationPresent(NotBlank.class) && (v == null || v.isBlank())) errs.add(fld.getName() + " must not be blank");
            if (fld.isAnnotationPresent(MaxLen.class) && v.length() > fld.getAnnotation(MaxLen.class).value()) errs.add(fld.getName() + " too long");
        }
        System.out.println(errs);
    }
}`
      },
      {
        title: "2. Mini Test Runner (@Run)",
        level: "Lab",
        requirements: ["Define @Run annotation for no-arg methods.", "Use reflection to invoke only @Run methods and report how many ran."],
        expectedOutput: "Runs only @Run-annotated methods and prints count.",
        code: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Target(ElementType.METHOD) @Retention(RetentionPolicy.RUNTIME) @interface Run {}
class SampleSuite {
    @Run public void testOne() { System.out.println("PASS testOne"); }
    public void helper() { System.out.println("Should NOT run"); }
    @Run public void testTwo() { System.out.println("PASS testTwo"); }
}
public class MiniRunner {
    public static void main(String[] args) throws Exception {
        SampleSuite s = new SampleSuite();
        int ran = 0;
        for (Method m : s.getClass().getDeclaredMethods()) {
            if (m.isAnnotationPresent(Run.class) && m.getParameterCount() == 0) {
                m.invoke(s);
                ran++;
            }
        }
        System.out.println("Total tests run: " + ran);
    }
}`
      },
      {
        title: "3. CSV Row Mapper (@Column)",
        level: "Advanced — Home",
        requirements: ["Define @Column(name) and populate an object's fields from header + data row by matching names."],
        expectedOutput: "Populates annotated fields from matching CSV columns.",
        code: `import java.lang.annotation.*;
import java.lang.reflect.*;
@Target(ElementType.FIELD) @Retention(RetentionPolicy.RUNTIME) @interface Column { String name(); }
class StudentRow { @Column(name="name") String fullName; @Column(name="roll") String rollNo; }
public class CsvMapper {
    public static void main(String[] args) throws Exception {
        String[] headers = {"roll", "name"}; String[] data = {"26CE064", "Jalp"};
        StudentRow row = new StudentRow();
        for (Field f : row.getClass().getDeclaredFields()) {
            if (f.isAnnotationPresent(Column.class)) {
                String col = f.getAnnotation(Column.class).name();
                for (int i = 0; i < headers.length; i++) if (headers[i].equals(col)) f.set(row, data[i]);
            }
        }
        System.out.println(row.rollNo + " -> " + row.fullName);
    }
}`
      }
    ],
    supplementary: [
      "Add a @MaxLength(10) rule on a String field and test it.",
      "Make the validator also print the field name with each error message."
    ],
    dataset: "No external dataset. Account with balance -100 created in code.",
    applications: "Validation frameworks, ORMs, test runners (JUnit), and DI containers (Spring).",
    learningOutcome: "The student can define custom annotations and process them at run time with reflection. (CO1, CO2)",
    postLab: "Commit and tag lab-07. Confirm negative balance produces @Positive error and valid account produces none.",
    rubrics: "Part A – 20%. Part B (80%): Custom annotations & meta-annotations – 35%; reflection validator – 35%; standard annotations – 10%; naming & viva – 20%."
  }
);
