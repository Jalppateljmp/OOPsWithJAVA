/* =====================================================================
   Zero-dependency Java Syntax Highlighter
   Handles strings, chars, single/multi-line comments, annotations,
   keywords, common JDK types, numbers, and method calls safely via HTML escaping.
   ===================================================================== */
(function () {
  const KEYWORDS = new Set([
    "abstract", "assert", "boolean", "break", "byte", "case", "catch", "char",
    "class", "const", "continue", "default", "do", "double", "else", "enum",
    "extends", "final", "finally", "float", "for", "goto", "if", "implements",
    "import", "instanceof", "int", "interface", "long", "native", "new",
    "non-sealed", "package", "permits", "private", "protected", "public",
    "record", "return", "sealed", "short", "static", "strictfp", "super",
    "switch", "synchronized", "this", "throw", "throws", "transient", "try",
    "var", "void", "volatile", "while", "yield", "true", "false", "null"
  ]);

  const TYPES = new Set([
    "String", "StringBuilder", "StringBuffer", "StringTokenizer", "Object",
    "Class", "System", "Math", "Integer", "Double", "Long", "Float", "Boolean",
    "Character", "Byte", "Short", "Number", "Throwable", "Exception", "Error",
    "RuntimeException", "ArithmeticException", "NullPointerException",
    "ArrayIndexOutOfBoundsException", "NumberFormatException",
    "IllegalArgumentException", "IllegalStateException",
    "IllegalMonitorStateException", "InterruptedException", "IOException",
    "ClassNotFoundException", "CloneNotSupportedException",
    "ReflectiveOperationException", "Cloneable", "Serializable", "Comparable",
    "Comparator", "AutoCloseable", "Iterable", "Iterator", "ListIterator",
    "Enumeration", "Collection", "Collections", "List", "ArrayList",
    "LinkedList", "Vector", "Stack", "Queue", "Deque", "Set", "HashSet",
    "LinkedHashSet", "TreeSet", "SortedSet", "Map", "HashMap", "LinkedHashMap",
    "TreeMap", "Hashtable", "SortedMap", "ConcurrentHashMap", "Objects",
    "Arrays", "Scanner", "Random", "Pattern", "Matcher", "Thread", "Runnable",
    "ExecutorService", "Executors", "TimeUnit", "AtomicLong", "Path", "Paths",
    "Files", "DirectoryStream", "BasicFileAttributes", "StandardOpenOption",
    "BufferedReader", "BufferedWriter", "FileReader", "FileWriter",
    "FileInputStream", "FileOutputStream", "ObjectInputStream",
    "ObjectOutputStream", "Field", "Method", "ElementType", "RetentionPolicy",
    "Assertions", "LocalDate", "CharSequence", "Override", "FunctionalInterface",
    "Retention", "Target", "SafeVarargs", "Test", "SuppressWarnings"
  ]);

  function esc(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Single-pass tokenizer avoids corrupting injected <span> tags
  const TOKEN_RE =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?[lLfFdD]?\b|\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\()|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  function highlightJava(code) {
    const src = String(code || "");
    let out = "";
    let last = 0;
    let m;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(src)) !== null) {
      if (m.index > last) {
        out += esc(src.slice(last, m.index));
      }
      const tok = m[0];
      if (tok.startsWith("//") || tok.startsWith("/*")) {
        out += `<span class="tok-com">${esc(tok)}</span>`;
      } else if (tok.startsWith('"') || tok.startsWith("'")) {
        out += `<span class="tok-str">${esc(tok)}</span>`;
      } else if (tok.startsWith("@")) {
        out += `<span class="tok-ann">${esc(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tok-num">${esc(tok)}</span>`;
      } else if (KEYWORDS.has(tok)) {
        out += `<span class="tok-kw">${esc(tok)}</span>`;
      } else if (TYPES.has(tok)) {
        out += `<span class="tok-type">${esc(tok)}</span>`;
      } else {
        // Check if followed by '(' (method call)
        const nextChar = src[TOKEN_RE.lastIndex];
        const rest = src.slice(TOKEN_RE.lastIndex);
        if (/^\s*\(/.test(rest) && nextChar !== undefined && !KEYWORDS.has(tok)) {
          out += `<span class="tok-fn">${esc(tok)}</span>`;
        } else {
          out += esc(tok);
        }
      }
      last = TOKEN_RE.lastIndex;
    }
    if (last < src.length) out += esc(src.slice(last));
    return out;
  }

  function highlightJavaLines(code) {
    const highlighted = highlightJava(code).split("\n");
    return highlighted
      .map(
        (line, i) =>
          `<tr><td class="ln">${i + 1}</td><td class="lc">${line || " "}</td></tr>`
      )
      .join("");
  }

  window.JavaHL = { esc, highlightJava, highlightJavaLines };
})();
