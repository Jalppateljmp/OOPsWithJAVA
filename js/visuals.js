/* =====================================================================
   Visual SVG Diagrams & Interactive OOP Mini-Labs
   Theme-aware (uses CSS variables), zero dependencies, 100% offline.
   Makes tricky Java OOP concepts intuitive in seconds!
   ===================================================================== */
(function () {
  "use strict";

  /* -------------------- Crisp Theme-Aware SVG Diagrams -------------------- */
  function svgWrap(title, viewBox, body) {
    return `
      <figure class="svg-diagram">
        <figcaption class="svg-diagram-cap">
          <span class="svg-dot"></span>${title}
        </figcaption>
        <div class="svg-diagram-scroll">
          <svg viewBox="${viewBox}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
            ${body}
          </svg>
        </div>
      </figure>`;
  }

  const DIAGRAMS = {
    /* Unit 1 — JDK / JRE / JVM & Compile Pipeline */
    "u1-t2": () =>
      svgWrap(
        "Visual Pipeline: How Java Runs Everywhere (JDK ⊃ JRE ⊃ JVM)",
        "0 0 760 270",
        `
        <defs>
          <marker id="arrB" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="var(--primary)"/>
          </marker>
          <marker id="arrG" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="var(--success)"/>
          </marker>
        </defs>
        <!-- Step 1: Source -->
        <rect x="18" y="34" width="136" height="66" rx="12" fill="var(--primary-soft)" stroke="var(--primary-border)" stroke-width="1.5"/>
        <text x="86" y="61" text-anchor="middle" fill="var(--primary-ink)" font-size="13" font-weight="700" font-family="var(--font-mono)">Hello.java</text>
        <text x="86" y="81" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Human-readable code</text>
        <!-- Arrow -->
        <line x1="154" y1="67" x2="218" y2="67" stroke="var(--primary)" stroke-width="2" marker-end="url(#arrB)"/>
        <rect x="163" y="42" width="46" height="19" rx="6" fill="var(--surface)" stroke="var(--border)"/>
        <text x="186" y="55" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">javac</text>
        <!-- Step 2: Bytecode -->
        <rect x="224" y="34" width="166" height="66" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" stroke-width="1.5"/>
        <text x="307" y="61" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="700" font-family="var(--font-mono)">Hello.class</text>
        <text x="307" y="81" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Platform-independent Bytecode</text>
        <!-- Branching arrows to OS JVMs -->
        <path d="M390 67 C425 67, 425 32, 466 32" fill="none" stroke="var(--success)" stroke-width="2" marker-end="url(#arrG)"/>
        <line x1="390" y1="67" x2="466" y2="67" stroke="var(--success)" stroke-width="2" marker-end="url(#arrG)"/>
        <path d="M390 67 C425 67, 425 102, 466 102" fill="none" stroke="var(--success)" stroke-width="2" marker-end="url(#arrG)"/>
        <!-- JVMs -->
        <rect x="472" y="14" width="145" height="32" rx="8" fill="var(--success-soft)" stroke="var(--success-border)" stroke-width="1.3"/>
        <text x="544" y="34" text-anchor="middle" fill="var(--success)" font-size="11.5" font-weight="700">Windows JVM + JIT</text>
        <rect x="472" y="51" width="145" height="32" rx="8" fill="var(--success-soft)" stroke="var(--success-border)" stroke-width="1.3"/>
        <text x="544" y="71" text-anchor="middle" fill="var(--success)" font-size="11.5" font-weight="700">macOS JVM + JIT</text>
        <rect x="472" y="88" width="145" height="32" rx="8" fill="var(--success-soft)" stroke="var(--success-border)" stroke-width="1.3"/>
        <text x="544" y="108" text-anchor="middle" fill="var(--success)" font-size="11.5" font-weight="700">Linux JVM + JIT</text>
        <!-- Native -->
        <line x1="617" y1="30" x2="646" y2="30" stroke="var(--success)" stroke-width="1.6" marker-end="url(#arrG)"/>
        <line x1="617" y1="67" x2="646" y2="67" stroke="var(--success)" stroke-width="1.6" marker-end="url(#arrG)"/>
        <line x1="617" y1="104" x2="646" y2="104" stroke="var(--success)" stroke-width="1.6" marker-end="url(#arrG)"/>
        <rect x="652" y="16" width="90" height="102" rx="10" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.3"/>
        <text x="697" y="59" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Native</text>
        <text x="697" y="75" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Machine</text>
        <text x="697" y="91" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Code (OS)</text>

        <!-- Nested JDK / JRE / JVM -->
        <rect x="18" y="142" width="724" height="114" rx="14" fill="var(--primary-soft)" stroke="var(--primary-border)" stroke-width="1.5"/>
        <text x="36" y="165" fill="var(--primary-ink)" font-size="12.5" font-weight="800">JDK (Java Development Kit)</text>
        <text x="238" y="165" fill="var(--text-secondary)" font-size="11">Dev Tools: javac · java · jar · javadoc · javap · debugger</text>
        <rect x="36" y="176" width="688" height="66" rx="11" fill="var(--info-soft)" stroke="var(--info-border)" stroke-width="1.4"/>
        <text x="54" y="198" fill="var(--info)" font-size="12" font-weight="800">JRE (Java Runtime Environment)</text>
        <text x="275" y="198" fill="var(--text-secondary)" font-size="11">Standard Libraries (java.lang, java.util, java.io, java.nio…)</text>
        <rect x="54" y="207" width="652" height="25" rx="7" fill="var(--success-soft)" stroke="var(--success-border)" stroke-width="1.3"/>
        <text x="380" y="224" text-anchor="middle" fill="var(--success)" font-size="11.5" font-weight="700">JVM (ClassLoader · Bytecode Verifier · Interpreter · JIT Compiler · Garbage Collector)</text>
        `
      ),

    /* Unit 1 — Stack vs Heap */
    "u1-t4": () =>
      svgWrap(
        "Memory Map: Stack (Method Calls & Locals) vs Heap (Objects)",
        "0 0 760 205",
        `
        <defs>
          <marker id="ptr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="var(--accent)"/>
          </marker>
        </defs>
        <rect x="20" y="16" width="290" height="172" rx="13" fill="var(--primary-soft)" stroke="var(--primary-border)" stroke-width="1.5"/>
        <text x="165" y="40" text-anchor="middle" fill="var(--primary-ink)" font-size="13" font-weight="800">STACK (Per-Thread · LIFO)</text>
        <rect x="38" y="54" width="254" height="118" rx="9" fill="var(--surface)" stroke="var(--border)"/>
        <text x="52" y="74" fill="var(--text-muted)" font-size="10.5" font-weight="700">main() frame</text>
        <rect x="52" y="84" width="226" height="32" rx="6" fill="var(--surface-subtle)" stroke="var(--border)"/>
        <text x="64" y="104" fill="var(--text)" font-size="12" font-family="var(--font-mono)">int z = <tspan fill="var(--accent)" font-weight="700">13</tspan>  (raw value)</text>
        <rect x="52" y="124" width="226" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)"/>
        <text x="64" y="144" fill="var(--text)" font-size="12" font-family="var(--font-mono)">obj = <tspan fill="var(--accent)" font-weight="700">@7f3a</tspan> (address)</text>

        <path d="M278 140 C340 140, 355 102, 420 102" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#ptr)"/>

        <rect x="426" y="16" width="314" height="172" rx="13" fill="var(--success-soft)" stroke="var(--success-border)" stroke-width="1.5"/>
        <text x="583" y="40" text-anchor="middle" fill="var(--success)" font-size="13" font-weight="800">HEAP (Shared · Garbage Collected)</text>
        <rect x="448" y="56" width="270" height="84" rx="10" fill="var(--surface)" stroke="var(--success-border)" stroke-width="1.5"/>
        <text x="462" y="77" fill="var(--success)" font-size="11" font-weight="700" font-family="var(--font-mono)">VariablesDemo @7f3a</text>
        <text x="462" y="100" fill="var(--text)" font-size="12" font-family="var(--font-mono)">x = 15   (instance field)</text>
        <text x="462" y="122" fill="var(--text-secondary)" font-size="11.5" font-family="var(--font-mono)">defaultInt = 0</text>
        <rect x="448" y="150" width="270" height="28" rx="7" fill="var(--info-soft)" stroke="var(--info-border)"/>
        <text x="583" y="168" text-anchor="middle" fill="var(--info)" font-size="11" font-weight="700">Class Area: static int y = 22 (1 shared copy!)</text>
        `
      ),

    /* Unit 4 — Inheritance Forms & Diamond Problem */
    "u4-t1": () =>
      svgWrap(
        "Forms of Inheritance in Java & How Interfaces Solve Multiple Inheritance",
        "0 0 760 190",
        `
        <defs>
          <marker id="inh" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" fill="var(--primary)"/>
          </marker>
        </defs>
        <!-- Single -->
        <rect x="14" y="14" width="142" height="162" rx="12" fill="var(--surface-subtle)" stroke="var(--border)"/>
        <text x="85" y="34" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">SINGLE</text>
        <rect x="52" y="48" width="66" height="32" rx="8" fill="var(--primary-soft)" stroke="var(--primary-border)"/>
        <text x="85" y="69" text-anchor="middle" fill="var(--primary-ink)" font-size="12" font-weight="700">A</text>
        <line x1="85" y1="116" x2="85" y2="83" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#inh)"/>
        <rect x="52" y="118" width="66" height="32" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="85" y="139" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">B</text>

        <!-- Multilevel -->
        <rect x="170" y="14" width="142" height="162" rx="12" fill="var(--surface-subtle)" stroke="var(--border)"/>
        <text x="241" y="34" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">MULTILEVEL</text>
        <rect x="208" y="44" width="66" height="26" rx="7" fill="var(--primary-soft)" stroke="var(--primary-border)"/>
        <text x="241" y="61" text-anchor="middle" fill="var(--primary-ink)" font-size="11.5" font-weight="700">Person</text>
        <line x1="241" y1="90" x2="241" y2="73" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#inh)"/>
        <rect x="208" y="91" width="66" height="26" rx="7" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="241" y="108" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Staff</text>
        <line x1="241" y1="137" x2="241" y2="120" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#inh)"/>
        <rect x="208" y="138" width="66" height="26" rx="7" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="241" y="155" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Teacher</text>

        <!-- Hierarchical -->
        <rect x="326" y="14" width="186" height="162" rx="12" fill="var(--surface-subtle)" stroke="var(--border)"/>
        <text x="419" y="34" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">HIERARCHICAL</text>
        <rect x="374" y="48" width="90" height="32" rx="8" fill="var(--primary-soft)" stroke="var(--primary-border)"/>
        <text x="419" y="69" text-anchor="middle" fill="var(--primary-ink)" font-size="12" font-weight="700">Account</text>
        <line x1="376" y1="118" x2="404" y2="83" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#inh)"/>
        <line x1="462" y1="118" x2="434" y2="83" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#inh)"/>
        <rect x="340" y="120" width="72" height="32" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="376" y="140" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">Savings</text>
        <rect x="426" y="120" width="72" height="32" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="462" y="140" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">Current</text>

        <!-- Multiple via Interface -->
        <rect x="526" y="14" width="220" height="162" rx="12" fill="var(--success-soft)" stroke="var(--success-border)"/>
        <text x="636" y="34" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="800">MULTIPLE (INTERFACES ONLY)</text>
        <rect x="544" y="48" width="84" height="32" rx="8" fill="var(--surface)" stroke="var(--success-border)" stroke-dasharray="4,2"/>
        <text x="586" y="68" text-anchor="middle" fill="var(--success)" font-size="10.5" font-weight="700">&laquo;I1&raquo; Save</text>
        <rect x="644" y="48" width="84" height="32" rx="8" fill="var(--surface)" stroke="var(--success-border)" stroke-dasharray="4,2"/>
        <text x="686" y="68" text-anchor="middle" fill="var(--success)" font-size="10.5" font-weight="700">&laquo;I2&raquo; Audit</text>
        <line x1="612" y1="120" x2="588" y2="83" stroke="var(--success)" stroke-width="1.6" stroke-dasharray="3,2"/>
        <line x1="660" y1="120" x2="684" y2="83" stroke="var(--success)" stroke-width="1.6" stroke-dasharray="3,2"/>
        <rect x="584" y="120" width="104" height="32" rx="8" fill="var(--surface)" stroke="var(--success)" stroke-width="1.5"/>
        <text x="636" y="140" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">class Account</text>
        <text x="636" y="168" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Avoids class Diamond ambiguity</text>
        `
      ),

    /* Unit 5 — Exception Hierarchy */
    "u5-t1": () =>
      svgWrap(
        "Java Exception Hierarchy (java.lang.Throwable)",
        "0 0 760 220",
        `
        <rect x="292" y="14" width="176" height="40" rx="10" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="380" y="39" text-anchor="middle" fill="var(--primary-ink)" font-size="13" font-weight="800" font-family="var(--font-mono)">Throwable</text>

        <path d="M380 54 L380 74 L220 74 L220 92" fill="none" stroke="var(--border-strong)" stroke-width="1.8"/>
        <path d="M380 54 L380 74 L585 74 L585 92" fill="none" stroke="var(--border-strong)" stroke-width="1.8"/>

        <!-- Exception branch -->
        <rect x="130" y="92" width="180" height="38" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="220" y="116" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">Exception</text>

        <path d="M220 130 L220 148 L120 148 L120 164" fill="none" stroke="var(--border-strong)" stroke-width="1.6"/>
        <path d="M220 130 L220 148 L330 148 L330 164" fill="none" stroke="var(--border-strong)" stroke-width="1.6"/>

        <rect x="20" y="164" width="200" height="44" rx="9" fill="var(--info-soft)" stroke="var(--info-border)" stroke-width="1.4"/>
        <text x="120" y="182" text-anchor="middle" fill="var(--info)" font-size="11.5" font-weight="800">RuntimeException (Unchecked)</text>
        <text x="120" y="198" text-anchor="middle" fill="var(--text-secondary)" font-size="10">Arithmetic · NullPointer · IndexOOB</text>

        <rect x="234" y="164" width="194" height="44" rx="9" fill="var(--success-soft)" stroke="var(--success-border)" stroke-width="1.4"/>
        <text x="331" y="182" text-anchor="middle" fill="var(--success)" font-size="11.5" font-weight="800">Checked Exceptions</text>
        <text x="331" y="198" text-anchor="middle" fill="var(--text-secondary)" font-size="10">IOException · Interrupted · BankException</text>

        <!-- Error branch -->
        <rect x="495" y="92" width="180" height="38" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>
        <text x="585" y="116" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">Error (JVM Fatal)</text>
        <line x1="585" y1="130" x2="585" y2="164" stroke="var(--danger-border)" stroke-width="1.6" stroke-dasharray="4,2"/>
        <rect x="470" y="164" width="230" height="44" rx="9" fill="var(--surface-subtle)" stroke="var(--danger-border)" stroke-width="1.4"/>
        <text x="585" y="182" text-anchor="middle" fill="var(--danger)" font-size="11" font-weight="700">Do NOT catch normally</text>
        <text x="585" y="198" text-anchor="middle" fill="var(--text-secondary)" font-size="10">OutOfMemoryError · StackOverflowError</text>
        `
      ),

    /* Unit 6 — Thread Life Cycle */
    "u6-t3": () =>
      svgWrap(
        "Java Thread Life Cycle (from MultiThreading.pdf p. 14)",
        "0 0 760 220",
        `
        <defs>
          <marker id="tArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" fill="var(--primary)"/>
          </marker>
          <marker id="tWarn" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" fill="var(--accent)"/>
          </marker>
        </defs>
        <rect x="20" y="42" width="110" height="48" rx="24" fill="var(--info-soft)" stroke="var(--info)" stroke-width="1.5"/>
        <text x="75" y="70" text-anchor="middle" fill="var(--info)" font-size="12.5" font-weight="800">NEW</text>

        <line x1="130" y1="66" x2="200" y2="66" stroke="var(--primary)" stroke-width="2" marker-end="url(#tArr)"/>
        <text x="165" y="57" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-family="var(--font-mono)">start()</text>

        <rect x="206" y="42" width="142" height="48" rx="24" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="277" y="64" text-anchor="middle" fill="var(--primary-ink)" font-size="12" font-weight="800">RUNNABLE</text>
        <text x="277" y="79" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Ready queue</text>

        <path d="M348 56 L418 56" stroke="var(--primary)" stroke-width="2" marker-end="url(#tArr)"/>
        <path d="M418 76 L348 76" stroke="var(--primary)" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#tArr)"/>
        <text x="383" y="47" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">OS picks</text>
        <text x="383" y="90" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">yield / preempt</text>

        <rect x="424" y="42" width="130" height="48" rx="24" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.8"/>
        <text x="489" y="70" text-anchor="middle" fill="var(--success)" font-size="12.5" font-weight="800">RUNNING</text>

        <line x1="554" y1="66" x2="620" y2="66" stroke="var(--primary)" stroke-width="2" marker-end="url(#tArr)"/>
        <text x="587" y="57" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">run() ends</text>

        <rect x="626" y="42" width="118" height="48" rx="24" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>
        <text x="685" y="70" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="800">TERMINATED</text>

        <!-- Waiting / Blocked state below -->
        <path d="M489 90 L489 144" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#tWarn)"/>
        <text x="572" y="122" fill="var(--accent)" font-size="9.5">sleep() · wait() · join() · lock wait</text>
        <rect x="268" y="146" width="276" height="52" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="406" y="169" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">BLOCKED / WAITING / TIMED_WAITING</text>
        <text x="406" y="186" text-anchor="middle" fill="var(--text-secondary)" font-size="9.8">Note: sleep() keeps locks · wait() releases locks!</text>
        <path d="M277 146 L277 94" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#tArr)"/>
        <text x="206" y="124" fill="var(--text-secondary)" font-size="9.5">notify() · lock free</text>
        <text x="218" y="136" fill="var(--text-secondary)" font-size="9.5">sleep done · join done</text>
        `
      ),

    /* Unit 7 — Collections & Map Hierarchy */
    "u7-t3": () =>
      svgWrap(
        "Core Java Collections & Map Hierarchy (java.util)",
        "0 0 760 218",
        `
        <rect x="20" y="14" width="465" height="190" rx="14" fill="var(--primary-soft)" stroke="var(--primary-border)" stroke-width="1.3"/>
        <text x="38" y="36" fill="var(--primary-ink)" font-size="11" font-weight="800">Iterable ──► Collection (Single Elements)</text>

        <rect x="38" y="54" width="134" height="134" rx="10" fill="var(--surface)" stroke="var(--primary-border)"/>
        <text x="105" y="75" text-anchor="middle" fill="var(--primary-ink)" font-size="12.5" font-weight="800">List</text>
        <text x="105" y="91" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Ordered · Duplicates OK</text>
        <line x1="54" y1="100" x2="156" y2="100" stroke="var(--border)"/>
        <text x="105" y="120" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">ArrayList</text>
        <text x="105" y="139" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">LinkedList</text>
        <text x="105" y="158" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">Vector</text>
        <text x="105" y="176" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-family="var(--font-mono)">↳ Stack (LIFO)</text>

        <rect x="186" y="54" width="138" height="134" rx="10" fill="var(--surface)" stroke="var(--success-border)"/>
        <text x="255" y="75" text-anchor="middle" fill="var(--success)" font-size="12.5" font-weight="800">Set</text>
        <text x="255" y="91" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Unique Elements Only</text>
        <line x1="202" y1="100" x2="308" y2="100" stroke="var(--border)"/>
        <text x="255" y="122" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">HashSet</text>
        <text x="255" y="144" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">LinkedHashSet</text>
        <text x="255" y="166" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">TreeSet (Sorted)</text>

        <rect x="338" y="54" width="130" height="134" rx="10" fill="var(--surface)" stroke="var(--info-border)"/>
        <text x="403" y="75" text-anchor="middle" fill="var(--info)" font-size="12.5" font-weight="800">Queue / Deque</text>
        <text x="403" y="91" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">FIFO / Double-Ended</text>
        <line x1="354" y1="100" x2="452" y2="100" stroke="var(--border)"/>
        <text x="403" y="128" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">LinkedList</text>
        <text x="403" y="152" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">ArrayDeque</text>

        <!-- Map separate root -->
        <rect x="506" y="14" width="234" height="190" rx="14" fill="var(--accent-soft)" stroke="var(--accent-border)" stroke-width="1.3"/>
        <text x="524" y="36" fill="var(--accent)" font-size="11" font-weight="800">Map&lt;K, V&gt; (Separate Root!)</text>
        <rect x="524" y="54" width="198" height="134" rx="10" fill="var(--surface)" stroke="var(--accent-border)"/>
        <text x="623" y="75" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="700">Unique Key → Value Pairs</text>
        <line x1="540" y1="86" x2="706" y2="86" stroke="var(--border)"/>
        <text x="623" y="106" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">HashMap (fast O(1))</text>
        <text x="623" y="125" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">LinkedHashMap</text>
        <text x="623" y="144" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">TreeMap (sorted keys)</text>
        <text x="623" y="163" text-anchor="middle" fill="var(--text)" font-size="11" font-family="var(--font-mono)">Hashtable (legacy)</text>
        <text x="623" y="181" text-anchor="middle" fill="var(--success)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">ConcurrentHashMap</text>
        `
      )
  };

  /* -------------------- TL;DR 10-Second Summaries + Difficulty -------------------- */
  const META_BY_TOPIC = {
    "u1-t1": { diff: "Beginner", mins: 3, tldr: "Java (1995, James Gosling) compiles to OS-neutral bytecode, removes error-prone C++ pointers, and shines for security, portability &amp; built-in threads." },
    "u1-t2": { diff: "Exam Favorite", mins: 4, tldr: "<strong>JDK</strong> compiles (<code>javac</code>) → <strong><code>.class</code> bytecode</strong> (platform-independent) → OS-specific <strong>JVM</strong> runs it via JIT." },
    "u1-t3": { diff: "Beginner", mins: 3, tldr: "Execution starts at <code>public static void main(String[] args)</code>. At most ONE <code>public</code> class per <code>.java</code> file, matching the filename exactly." },
    "u1-t4": { diff: "Core", mins: 4, tldr: "Local variables live on the <strong>Stack</strong> (no default value); objects live on the <strong>Heap</strong>; <code>static</code> fields exist as ONE shared copy per class." },
    "u1-t5": { diff: "Exam Favorite", mins: 4, tldr: "<code>byte</code>, <code>short</code>, and <code>char</code> ALWAYS promote to <code>int</code> before binary arithmetic. Narrowing casts require <code>(type)</code> and can overflow." },
    "u1-t6": { diff: "Beginner", mins: 2, tldr: "Procedural code separates data and functions. OOP <strong>couples data + methods inside objects</strong> with controlled access." },
    "u1-t7": { diff: "Core", mins: 3, tldr: "Use <code>enum</code> for fixed menus, <code>record</code> for immutable read-only data, and arrow <code>switch</code> expressions for zero fall-through." },
    "u2-t1": { diff: "Core", mins: 3, tldr: "A class is a blueprint; <code>new</code> allocates an object on the Heap. Copying a reference (<code>p2 = p1</code>) does <strong>NOT</strong> clone the object!" },
    "u2-t2": { diff: "Core", mins: 4, tldr: "Constructors have the class name, NO return type (not even <code>void</code>), and can chain inside the same class via <code>this(...)</code> on line 1." },
    "u2-t3": { diff: "Exam Favorite", mins: 3, tldr: "Overload by changing parameter <strong>count, type, or order</strong> — return type alone never works! Recursion needs a reachable base case." },
    "u2-t4": { diff: "Exam Favorite", mins: 3, tldr: "Java is strictly <strong>pass-by-value</strong>: for objects, the value copied is the reference address — field edits stick, rebinding does not." },
    "u2-t5": { diff: "Core", mins: 3, tldr: "<code>static</code> = shared per class; <code>final</code> = constant / no override / no subclass; <strong>encapsulation</strong> = <code>private</code> fields + validated methods." },
    "u2-t6": { diff: "Core", mins: 4, tldr: "Static nested classes stand alone (<code>Outer.Nested</code>); non-static inner classes hold a link to an outer object; anonymous classes override inline." },
    "u2-t7": { diff: "Beginner", mins: 3, tldr: "GC frees unreferenced Heap objects automatically (daemon thread). <code>System.gc()</code> is only a hint; prefer <code>try-with-resources</code> over <code>finalize()</code>." },
    "u3-t1": { diff: "Core", mins: 3, tldr: "Arrays have fixed size set at creation (<code>new int[3]</code>), never declaration. <code>new int[-4]</code> compiles but throws <code>NegativeArraySizeException</code>." },
    "u3-t2": { diff: "Core", mins: 2, tldr: "Java 2D arrays are arrays of arrays, so rows can vary in length (ragged). Print cleanly with <code>Arrays.toString()</code> / <code>deepToString()</code>." },
    "u3-t3": { diff: "Exam Favorite", mins: 4, tldr: "<code>String</code> is <strong>immutable</strong>. Literals share the String Constant Pool; <code>new String()</code> allocates on Heap. Always compare text with <code>.equals()</code>!" },
    "u3-t4": { diff: "Exam Favorite", mins: 4, tldr: "Both are mutable: <code>StringBuffer</code> is synchronized (thread-safe), <code>StringBuilder</code> is faster (single-thread). Capacity grows <code>old*2 + 2</code> (16 → 34)." },
    "u3-t5": { diff: "Core", mins: 3, tldr: "<code>StringTokenizer</code> splits by delimiters; <code>Pattern</code>/<code>Matcher</code> with anchors <code>^...$</code> validate exact formats (mobile, email, PAN, IFSC)." },
    "u3-t6": { diff: "Exam Favorite", mins: 4, tldr: "Every class extends <code>Object</code>. Always override <code>equals()</code> and <code>hashCode()</code> <strong>together</strong> so hash collections stay accurate." },
    "u4-t1": { diff: "Core", mins: 3, tldr: "Classes extend ONE parent (no Diamond Problem); <code>private</code> parent fields stay hidden from subclasses — use getters/protected." },
    "u4-t2": { diff: "Core", mins: 3, tldr: "<code>super</code> reaches parent fields, methods, and constructors (line 1). Parent constructors ALWAYS run before child constructors." },
    "u4-t3": { diff: "Exam Favorite", mins: 3, tldr: "Overriding matches parent signature; JDK 5+ allows covariant subtype return types. <code>static</code> methods are hidden, never overridden." },
    "u4-t4": { diff: "Exam Favorite", mins: 4, tldr: "Upcast ref calls overridden child method at runtime (dynamic dispatch), yet sees ONLY parent members until safely downcast with <code>instanceof</code>." },
    "u4-t5": { diff: "Core", mins: 3, tldr: "Abstract classes cannot be instantiated, hold shared state + constructors + blank abstract methods for concrete subclasses to implement." },
    "u4-t6": { diff: "Exam Favorite", mins: 4, tldr: "Interfaces give multiple inheritance &amp; loose coupling. JDK 8 added <code>default</code>/<code>static</code>; JDK 9 added <code>private</code> helpers; lambdas target <code>@FunctionalInterface</code>." },
    "u4-t7": { diff: "Exam Favorite", mins: 4, tldr: "Packages organize &amp; protect classes. Remember Table 9-1 (<code>protected</code> crosses packages only in subclasses) and <code>CLASSPATH</code> = <code>.class/.jar</code>." },
    "u4-t8": { diff: "Core", mins: 4, tldr: "Mark custom annotations <code>@Retention(RUNTIME)</code> + <code>@Target</code>, then scan private fields dynamically via <code>getDeclaredFields()</code> + <code>setAccessible(true)</code>." },
    "u5-t1": { diff: "Core", mins: 3, tldr: "<code>Throwable</code> splits into unrecoverable <code>Error</code> and handleable <code>Exception</code> (checked + unchecked <code>RuntimeException</code>)." },
    "u5-t2": { diff: "Exam Favorite", mins: 3, tldr: "Order multiple <code>catch</code> blocks from <strong>most specific subclass → superclass</strong>, or <code>javac</code> rejects unreachable code!" },
    "u5-t3": { diff: "Exam Favorite", mins: 3, tldr: "<code>throw</code> fires one exception; <code>throws</code> warns callers; <code>finally</code> runs cleanup even when <code>try</code> executes <code>return</code>!" },
    "u5-t4": { diff: "Exam Favorite", mins: 4, tldr: "Compiler forces Handle-or-Declare for <strong>checked</strong> exceptions (<code>IOException</code>, <code>InterruptedException</code>); <code>RuntimeException</code> is unchecked." },
    "u5-t5": { diff: "Core", mins: 3, tldr: "Extend <code>Exception</code> for custom checked errors carrying domain fields like <code>shortfall</code>; chain root causes with <code>getCause()</code>." },
    "u5-t6": { diff: "Core", mins: 3, tldr: "<code>try (AutoCloseable r = ...)</code> guarantees closing in reverse order and preserves the original exception; <code>|</code> multi-catch parameters are <code>final</code>." },
    "u6-t1": { diff: "Beginner", mins: 3, tldr: "Threads share the Heap (fast context switches). JVM exits as soon as all <strong>user</strong> threads end — even if daemon threads (GC) are still running." },
    "u6-t2": { diff: "Exam Favorite", mins: 4, tldr: "Prefer <code>implements Runnable</code> (keeps inheritance slot free). Call <code>start()</code> — calling <code>run()</code> directly stays on the current thread!" },
    "u6-t3": { diff: "Exam Favorite", mins: 4, tldr: "NEW → RUNNABLE → RUNNING → BLOCKED/WAITING → TERMINATED. <code>sleep()</code> keeps locks; <code>wait()</code> releases locks!" },
    "u6-t4": { diff: "Exam Favorite", mins: 4, tldr: "Unprotected <code>balance += amt</code> loses updates (race condition). Protect critical sections with <code>synchronized</code> (or <code>AtomicLong</code>)." },
    "u6-t5": { diff: "Core", mins: 3, tldr: "Deadlock happens when two threads lock A→B and B→A. Break circular wait permanently by <strong>always locking in one sorted order</strong>." },
    "u6-t6": { diff: "Exam Favorite", mins: 4, tldr: "<code>wait()</code>/<code>notify()</code>/<code>notifyAll()</code> belong to <code>Object</code> and require owning the lock inside a <code>synchronized</code> block (always guard with <code>while</code>!)." },
    "u6-t7": { diff: "Core", mins: 3, tldr: "<code>ExecutorService</code> reuses fixed worker threads for batches. Always call <code>shutdown()</code> + <code>awaitTermination()</code> or the JVM won't exit." },
    "u7-t1": { diff: "Core", mins: 3, tldr: "Generics catch type bugs at compile time with zero casts; JVM uses <strong>type erasure</strong> in bytecode. No primitive type args (<code>Box&lt;Integer&gt;</code>)." },
    "u7-t2": { diff: "Core", mins: 3, tldr: "<code>&lt;N extends Number&gt;</code> unlocks numeric methods. Remember <strong>PECS</strong>: <code>? extends</code> to read (produce), <code>? super</code> to write (consume)." },
    "u7-t3": { diff: "Core", mins: 3, tldr: "<code>Map</code> is NOT a <code>Collection</code>. Remove safely during iteration with <code>it.remove()</code>; traverse both ways with <code>ListIterator</code>." },
    "u7-t4": { diff: "Exam Favorite", mins: 4, tldr: "<code>ArrayList</code> (+50% growth, faster, unsync) vs <code>Vector</code> (+100% double, sync) vs <code>LinkedList</code> (fast insert/delete at ends)." },
    "u7-t5": { diff: "Core", mins: 3, tldr: "<code>Set</code> forbids duplicates: <code>HashSet</code> (unordered), <code>LinkedHashSet</code> (insertion order), <code>TreeSet</code> (sorted). <code>Queue</code> = FIFO (<code>offer/poll/peek</code>)." },
    "u7-t6": { diff: "Exam Favorite", mins: 4, tldr: "<code>Comparable</code> defines ONE natural order (<code>compareTo</code>); <code>Comparator</code> adds custom orders (<code>compare</code>). Use <code>ConcurrentHashMap</code> across threads." },
    "u7-t7": { diff: "Core", mins: 4, tldr: "Implement <code>Serializable</code> + <code>serialVersionUID</code> to save objects; <code>transient</code> skips sensitive fields; prefer NIO <code>Path/Files</code> over old <code>File</code>." },
    "u7-t8": { diff: "Core", mins: 3, tldr: "Separate UI → Service → Repository → Model so JUnit 5 tests business rules cleanly with <code>@Test</code> &amp; <code>assertThrows</code>; ship via runnable JAR." }
  };

  /* -------------------- Interactive Mini-Labs -------------------- */
  function buildRefLab(container) {
    let step = 0;
    const steps = [
      { code: "Panda p1 = new Panda(); // weight = 95.5", p1: "@A1", p2: null, obj: "95.5 kg", note: "<code>new</code> allocates ONE Panda object on the Heap at <code>@A1</code>. Reference <code>p1</code> on the Stack points to it." },
      { code: "Panda p2 = p1;", p1: "@A1", p2: "@A1", obj: "95.5 kg", note: "<strong>No copy created!</strong> <code>p2</code> simply gets a copy of address <code>@A1</code> — both point to the SAME Panda." },
      { code: "p2.weight = 102.0;", p1: "@A1", p2: "@A1", obj: "102.0 kg", note: "Changing <code>p2.weight</code> mutates object <code>@A1</code>. Reading <code>p1.weight</code> now shows <strong>102.0 kg</strong> too!" },
      { code: "p1 = null;", p1: "null", p2: "@A1", obj: "102.0 kg", note: "<code>p1</code> lets go, but the Panda stays <strong>alive</strong> (not garbage-collected) because <code>p2</code> still holds <code>@A1</code>!" }
    ];

    function render() {
      const s = steps[step];
      container.innerHTML = `
        <div class="lab-widget">
          <div class="lab-head">
            <div>
              <span class="badge badge-info">Interactive Visualizer</span>
              <h4>Step Through Stack &amp; Heap Reference Aliasing</h4>
            </div>
            <div class="lab-step-btns">
              <button type="button" class="btn btn-sm" data-rl-prev ${step === 0 ? "disabled" : ""}>← Back</button>
              <span class="badge">${step + 1}/${steps.length}</span>
              <button type="button" class="btn btn-sm btn-primary" data-rl-next>${step < steps.length - 1 ? "Next Step →" : "Restart"}</button>
            </div>
          </div>
          <div class="lab-code-line"><code>${s.code}</code></div>
          <div class="lab-mem-grid">
            <div class="mem-col">
              <div class="mem-col-title">STACK (References)</div>
              <div class="mem-slot ${s.p1 === "null" ? "muted" : "active"}"><span>p1</span><strong>${s.p1}</strong></div>
              <div class="mem-slot ${!s.p2 ? "empty" : "active"}"><span>p2</span><strong>${s.p2 || "— (not declared)"}</strong></div>
            </div>
            <div class="mem-arrow-col">${s.p1 === "@A1" || s.p2 === "@A1" ? "➜" : "✕"}</div>
            <div class="mem-col">
              <div class="mem-col-title">HEAP (Actual Object)</div>
              <div class="mem-heap-obj ${step === 2 ? "flash" : ""}">
                <div class="mem-obj-head">Panda <span>@A1</span></div>
                <div class="mem-obj-body">weight = <strong>${s.obj}</strong></div>
                <div class="mem-obj-gc">GC status: <strong>Alive</strong> (refs: ${(s.p1 === "@A1" ? 1 : 0) + (s.p2 === "@A1" ? 1 : 0)})</div>
              </div>
            </div>
          </div>
          <p class="lab-explain">${s.note}</p>
        </div>`;
      container.querySelector("[data-rl-prev]")?.addEventListener("click", () => { if (step > 0) { step--; render(); } });
      container.querySelector("[data-rl-next]")?.addEventListener("click", () => { step = step < steps.length - 1 ? step + 1 : 0; render(); });
    }
    render();
  }

  function buildStringPoolLab(container) {
    let a = "s2", b = "s3";
    const info = {
      s1: { expr: 'new String("abc")', loc: "Heap (@H1)", val: "abc", addr: "H1" },
      s2: { expr: '"abc"', loc: "Pool (@P1)", val: "abc", addr: "P1" },
      s3: { expr: '"abc"', loc: "Pool (@P1)", val: "abc", addr: "P1" }
    };
    function render() {
      const sameRef = info[a].addr === info[b].addr;
      const sameVal = info[a].val === info[b].val;
      container.innerHTML = `
        <div class="lab-widget">
          <div class="lab-head">
            <div>
              <span class="badge badge-info">Interactive Explorer</span>
              <h4>Compare <code>==</code> vs <code>.equals()</code> on String Pool</h4>
            </div>
          </div>
          <div class="pool-visual">
            <div class="pool-box heap"><small>HEAP</small><div class="pool-pill">s1 → @H1: "abc"</div></div>
            <div class="pool-box pool"><small>STRING CONSTANT POOL (shared!)</small><div class="pool-pill shared">s2, s3 → @P1: "abc"</div></div>
          </div>
          <div class="pool-controls">
            <label>Compare
              <select class="filter-select" data-sp-a>
                ${Object.keys(info).map((k) => `<option value="${k}" ${a === k ? "selected" : ""}>${k} (${info[k].expr})</option>`).join("")}
              </select>
            </label>
            <span style="font-weight:700;color:var(--text-muted);">with</span>
            <label>
              <select class="filter-select" data-sp-b>
                ${Object.keys(info).map((k) => `<option value="${k}" ${b === k ? "selected" : ""}>${k} (${info[k].expr})</option>`).join("")}
              </select>
            </label>
          </div>
          <div class="pool-results">
            <div class="pool-res ${sameRef ? "yes" : "no"}">
              <span>${a} == ${b}</span>
              <strong>${sameRef}</strong>
              <small>${sameRef ? "Same memory address!" : "Different objects (@" + info[a].addr + " vs @" + info[b].addr + ")"}</small>
            </div>
            <div class="pool-res ${sameVal ? "yes" : "no"}">
              <span>${a}.equals(${b})</span>
              <strong>${sameVal}</strong>
              <small>Same characters: "abc"</small>
            </div>
          </div>
        </div>`;
      container.querySelector("[data-sp-a]").addEventListener("change", (e) => { a = e.target.value; render(); });
      container.querySelector("[data-sp-b]").addEventListener("change", (e) => { b = e.target.value; render(); });
    }
    render();
  }

  function buildAccessLab(container) {
    let mod = "protected";
    let loc = "diff-sub";
    const matrix = {
      private:   { "same-cls": [true, "Always accessible inside its own declaring class."], "same-sub": [false, "Hidden even from subclasses in the same package."], "same-non": [false, "Strictly private to the declaring class."], "diff-sub": [false, "Never visible outside its own class."], "diff-non": [false, "Never visible outside its own class."] },
      default:   { "same-cls": [true, "Visible inside its own class."], "same-sub": [true, "Same package gives package-private access."], "same-non": [true, "Any class in the same package can access it."], "diff-sub": [false, "Package-private NEVER crosses package boundaries — even via inheritance!"], "diff-non": [false, "Blocked outside its declaring package."] },
      protected: { "same-cls": [true, "Visible inside its own class."], "same-sub": [true, "Accessible in same package."], "same-non": [true, "Accessible in same package (often surprises students!)."], "diff-sub": [true, "Allowed in another package ONLY through inheritance (subclass reference)!"], "diff-non": [false, "Non-subclass in another package cannot see protected members."] },
      public:    { "same-cls": [true, "Public is accessible everywhere."], "same-sub": [true, "Public is accessible everywhere."], "same-non": [true, "Public is accessible everywhere."], "diff-sub": [true, "Public is accessible everywhere."], "diff-non": [true, "Public is accessible everywhere."] }
    };
    const locs = [
      ["same-cls", "Same class"],
      ["same-sub", "Same pkg subclass"],
      ["same-non", "Same pkg non-subclass"],
      ["diff-sub", "Diff pkg subclass"],
      ["diff-non", "Diff pkg non-subclass"]
    ];
    function render() {
      const [ok, reason] = matrix[mod][loc];
      container.innerHTML = `
        <div class="lab-widget">
          <div class="lab-head">
            <div>
              <span class="badge badge-info">Interactive Checker</span>
              <h4>Test Java Access Modifiers Instantly</h4>
            </div>
          </div>
          <div class="access-controls">
            <div>
              <small class="ac-lbl">Modifier</small>
              <div class="ac-pills">
                ${["private", "default", "protected", "public"].map((m) => `<button type="button" class="ac-pill ${mod === m ? "active" : ""}" data-ac-mod="${m}">${m}</button>`).join("")}
              </div>
            </div>
            <div>
              <small class="ac-lbl">Accessed From</small>
              <div class="ac-pills">
                ${locs.map(([id, lbl]) => `<button type="button" class="ac-pill ${loc === id ? "active" : ""}" data-ac-loc="${id}">${lbl}</button>`).join("")}
              </div>
            </div>
          </div>
          <div class="access-verdict ${ok ? "ok" : "no"}">
            <span class="verdict-pill">${ok ? "✓ ALLOWED" : "✕ COMPILE ERROR"}</span>
            <span>${reason}</span>
          </div>
        </div>`;
      container.querySelectorAll("[data-ac-mod]").forEach((b) => b.addEventListener("click", () => { mod = b.dataset.acMod; render(); }));
      container.querySelectorAll("[data-ac-loc]").forEach((b) => b.addEventListener("click", () => { loc = b.dataset.acLoc; render(); }));
    }
    render();
  }

  function buildRaceLab(container) {
    let lastResult = null;
    function simulate(sync) {
      let balance = 0;
      let lost = 0;
      if (sync) {
        balance = 10000;
      } else {
        // Simulate realistic read-add-write collisions across 10 threads x 1000 deposits
        for (let i = 0; i < 10000; i++) {
          if (Math.random() < 0.14) lost++;
          else balance++;
        }
      }
      lastResult = { sync, balance, lost, pct: Math.round((balance / 10000) * 100) };
      render();
    }
    function render() {
      const r = lastResult;
      container.innerHTML = `
        <div class="lab-widget">
          <div class="lab-head">
            <div>
              <span class="badge badge-amber">Interactive Simulator</span>
              <h4>Race Condition Demo (10 Threads × 1,000 Deposits of 1)</h4>
            </div>
          </div>
          <div class="race-actions">
            <button type="button" class="btn btn-sm btn-danger-outline" data-race-unsafe>Run WITHOUT synchronized</button>
            <button type="button" class="btn btn-sm btn-primary" data-race-safe>Run WITH synchronized</button>
          </div>
          ${r
            ? `<div class="race-result">
                <div class="race-meta">
                  <span>Mode: <strong>${r.sync ? "synchronized lock" : "unsafe (race condition!)"}</strong></span>
                  <strong style="color:${r.sync ? "var(--success)" : "var(--danger)"};">Final Balance: ${r.balance.toLocaleString()} / 10,000</strong>
                </div>
                <div class="progress-bar" style="height:12px;">
                  <div class="progress-bar-fill ${r.sync ? "green" : "danger"}" style="width:${r.pct}%"></div>
                </div>
                <p class="lab-explain" style="margin-top:8px;">${r.sync
                  ? "Every thread waited its turn on the monitor lock — <strong>0 lost updates</strong>, exact total 10,000 every run!"
                  : `Threads read stale values and overwrote each other — <strong>${r.lost.toLocaleString()} deposits vanished</strong>! Click again to see a different wrong number.`}</p>
              </div>`
            : `<p class="lab-explain">Expected final balance: <strong>10,000</strong>. Click either button above to simulate 10 concurrent <code>AccountWorker</code> threads!</p>`}
        </div>`;
      container.querySelector("[data-race-unsafe]").addEventListener("click", () => simulate(false));
      container.querySelector("[data-race-safe]").addEventListener("click", () => simulate(true));
    }
    render();
  }

  const INTERACTIVE_LABS = {
    "u2-t1": buildRefLab,
    "u3-t3": buildStringPoolLab,
    "u4-t7": buildAccessLab,
    "u6-t4": buildRaceLab
  };

  /* -------------------- Public API -------------------- */
  function progressRing(pct, color = "var(--primary)", size = 56, label = "") {
    const r = (size - 8) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (Math.max(0, Math.min(100, pct)) / 100) * c;
    return `
      <div class="ring-wrap" style="width:${size}px;height:${size}px;" aria-label="${label} ${pct}%">
        <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
          <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--border)" stroke-width="5"/>
          <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="5"
                  stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
                  transform="rotate(-90 ${size / 2} ${size / 2})" style="transition:stroke-dashoffset 0.45s ease;"/>
        </svg>
        <span class="ring-text">${pct}%</span>
      </div>`;
  }

  window.OOPVisuals = {
    getDiagram: (topicId) => (DIAGRAMS[topicId] ? DIAGRAMS[topicId]() : null),
    getMeta: (topicId) => META_BY_TOPIC[topicId] || { diff: "Core", mins: 3, tldr: null },
    hasInteractiveLab: (topicId) => Boolean(INTERACTIVE_LABS[topicId]),
    mountInteractiveLab: (topicId, container) => {
      if (INTERACTIVE_LABS[topicId] && container) INTERACTIVE_LABS[topicId](container);
    },
    mountAccessLab: (container) => buildAccessLab(container),
    progressRing
  };
})();
