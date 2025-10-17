// utils/quizData.js
// COMPLETE WORKING FILE - Replace your entire quizData.js with this

const quizData = {
  Python: {
    beginner: [
      { question: "What is the correct way to print 'Hello World' in Python?", options: ["echo 'Hello World'", "print('Hello World')", "console.log('Hello World')", "printf('Hello World')"], answer: "print('Hello World')" },
      { question: "Which data type is used to store text in Python?", options: ["int", "float", "str", "bool"], answer: "str" },
      { question: "How do you create a variable in Python?", options: ["var x = 5", "int x = 5", "x = 5", "let x = 5"], answer: "x = 5" },
      { question: "What symbol is used for comments in Python?", options: ["//", "#", "/*", "<!--"], answer: "#" },
      { question: "Which operator is used for exponentiation in Python?", options: ["^", "**", "pow", "exp"], answer: "**" },
      { question: "How do you get input from user in Python?", options: ["input()", "scanf()", "cin", "read()"], answer: "input()" },
      { question: "What is the output of: len('Python')?", options: ["5", "6", "7", "Error"], answer: "6" },
      { question: "Which keyword is used to create a function in Python?", options: ["function", "def", "func", "define"], answer: "def" },
      { question: "What is the correct syntax for an if statement?", options: ["if (x > 5)", "if x > 5:", "if x > 5 then:", "if(x > 5):"], answer: "if x > 5:" },
      { question: "How do you create a list in Python?", options: ["list = (1, 2, 3)", "list = [1, 2, 3]", "list = {1, 2, 3}", "list = <1, 2, 3>"], answer: "list = [1, 2, 3]" },
      { question: "What is the result of 10 // 3 in Python?", options: ["3.33", "3", "4", "3.0"], answer: "3" },
      { question: "Which method converts a string to lowercase?", options: [".toLower()", ".lowercase()", ".lower()", ".downcase()"], answer: ".lower()" },
      { question: "What does the 'break' statement do in a loop?", options: ["Pauses the loop", "Exits the loop", "Skips one iteration", "Restarts the loop"], answer: "Exits the loop" },
      { question: "How do you check if a key exists in a dictionary?", options: ["key in dict", "dict.hasKey(key)", "dict.contains(key)", "key.exists(dict)"], answer: "key in dict" },
      { question: "What is the correct way to import a module?", options: ["include module", "import module", "require module", "using module"], answer: "import module" }
    ],
    intermediate: [
      { question: "What is a list comprehension in Python?", options: ["A way to create lists using loops in one line", "A method to compress lists", "A list sorting algorithm", "A list debugging tool"], answer: "A way to create lists using loops in one line" },
      { question: "What does *args allow in a function?", options: ["Fixed arguments", "Variable number of arguments", "Keyword arguments", "Default arguments"], answer: "Variable number of arguments" },
      { question: "What is the purpose of __init__ method?", options: ["To delete an object", "To initialize object attributes", "To copy an object", "To print an object"], answer: "To initialize object attributes" },
      { question: "Which module is used for regular expressions?", options: ["regex", "re", "regexp", "pattern"], answer: "re" },
      { question: "What does 'self' represent in a class?", options: ["The class itself", "The parent class", "The current instance", "A static variable"], answer: "The current instance" },
      { question: "How do you handle exceptions in Python?", options: ["try-catch", "try-except", "try-error", "catch-throw"], answer: "try-except" },
      { question: "What is a lambda function?", options: ["A named function", "An anonymous function", "A recursive function", "A built-in function"], answer: "An anonymous function" },
      { question: "What does the 'yield' keyword do?", options: ["Stops the function", "Creates a generator", "Returns multiple values", "Pauses execution"], answer: "Creates a generator" },
      { question: "Which data structure is unordered and mutable?", options: ["List", "Tuple", "Dictionary", "String"], answer: "Dictionary" },
      { question: "What is the difference between '==' and 'is'?", options: ["No difference", "== checks value, is checks identity", "is checks value, == checks identity", "Both check identity"], answer: "== checks value, is checks identity" },
      { question: "What does the 'with' statement ensure?", options: ["Faster execution", "Proper resource cleanup", "Error handling", "Variable scope"], answer: "Proper resource cleanup" },
      { question: "How do you create a shallow copy of a list?", options: ["list.copy()", "copy(list)", "list.clone()", "clone(list)"], answer: "list.copy()" },
      { question: "What is a decorator in Python?", options: ["A design pattern", "A function modifier", "A class attribute", "An error handler"], answer: "A function modifier" },
      { question: "What does the map() function do?", options: ["Creates a dictionary", "Applies function to all items", "Filters items", "Sorts items"], answer: "Applies function to all items" },
      { question: "What is the purpose of __str__ method?", options: ["Convert to string", "Define string representation", "Compare strings", "Concatenate strings"], answer: "Define string representation" }
    ],
    advanced: [
      { question: "What is the GIL in Python?", options: ["Global Interpreter Lock", "General Input Library", "Graphical Interface Layer", "Generic Iterator List"], answer: "Global Interpreter Lock" },
      { question: "What is metaclass in Python?", options: ["A parent class", "A class of a class", "An abstract class", "A static class"], answer: "A class of a class" },
      { question: "What is the difference between deepcopy and copy?", options: ["No difference", "deepcopy copies nested objects independently", "copy is faster", "deepcopy only works on lists"], answer: "deepcopy copies nested objects independently" },
      { question: "What does asyncio provide?", options: ["Multithreading", "Asynchronous programming", "Parallel processing", "Event handling"], answer: "Asynchronous programming" },
      { question: "What is a descriptor in Python?", options: ["A documentation string", "An object that manages attribute access", "A type hint", "A debugging tool"], answer: "An object that manages attribute access" },
      { question: "What is monkey patching?", options: ["Debugging technique", "Dynamic modification of code at runtime", "Error handling method", "Testing framework"], answer: "Dynamic modification of code at runtime" },
      { question: "What does the @property decorator do?", options: ["Makes method private", "Creates a getter method", "Defines class variable", "Enables inheritance"], answer: "Creates a getter method" },
      { question: "What is the purpose of __slots__?", options: ["Define method slots", "Restrict dynamic attributes", "Create class hierarchy", "Enable polymorphism"], answer: "Restrict dynamic attributes" },
      { question: "What is context manager protocol?", options: ["Error handling", "__enter__ and __exit__ methods", "Thread management", "Memory management"], answer: "__enter__ and __exit__ methods" },
      { question: "What does functools.wraps do?", options: ["Wraps functions in try-catch", "Preserves metadata of decorated function", "Creates function wrapper", "Handles function errors"], answer: "Preserves metadata of decorated function" },
      { question: "What is the difference between @staticmethod and @classmethod?", options: ["No difference", "@classmethod receives cls as first argument", "staticmethod is faster", "@staticmethod can access class variables"], answer: "@classmethod receives cls as first argument" },
      { question: "What is MRO in Python?", options: ["Method Resolution Order", "Memory Resource Optimization", "Module Reference Object", "Multiple Return Output"], answer: "Method Resolution Order" }
    ]
  },
  "C++": {
    beginner: [
      { question: "What is the correct way to output text in C++?", options: ["print('Hello')", "cout << 'Hello'", "console.log('Hello')", "printf('Hello')"], answer: "cout << 'Hello'" },
      { question: "Which header file is needed for cout?", options: ["#include <stdio.h>", "#include <iostream>", "#include <string>", "#include <vector>"], answer: "#include <iostream>" },
      { question: "How do you declare an integer variable?", options: ["var x = 5", "int x = 5", "x = 5", "integer x = 5"], answer: "int x = 5" },
      { question: "What symbol ends a statement in C++?", options: [".", ",", ";", ":"], answer: ";" },
      { question: "Which keyword is used for comments in C++?", options: ["#", "//", "/**/", "Both // and /**/"], answer: "Both // and /**/" },
      { question: "What is the entry point of a C++ program?", options: ["start()", "main()", "begin()", "init()"], answer: "main()" },
      { question: "How do you get input in C++?", options: ["cin >>", "input()", "scanf()", "read()"], answer: "cin >>" },
      { question: "Which operator is used for address-of?", options: ["*", "&", "@", "#"], answer: "&" },
      { question: "What is the size of int typically?", options: ["2 bytes", "4 bytes", "8 bytes", "Depends on system"], answer: "4 bytes" },
      { question: "How do you create an array of 5 integers?", options: ["int arr[5]", "array<int, 5>", "int[5] arr", "arr = new int[5]"], answer: "int arr[5]" },
      { question: "What is the correct syntax for a while loop?", options: ["while (condition) {}", "while condition:", "loop while (condition)", "do while (condition)"], answer: "while (condition) {}" },
      { question: "Which keyword is used to define a constant?", options: ["constant", "const", "final", "static"], answer: "const" }
    ],
    intermediate: [
      { question: "What is a pointer in C++?", options: ["A data type", "A variable storing memory address", "A function", "An operator"], answer: "A variable storing memory address" },
      { question: "What does 'new' operator do?", options: ["Creates variable", "Allocates dynamic memory", "Deletes memory", "Copies object"], answer: "Allocates dynamic memory" },
      { question: "What is the purpose of destructor?", options: ["Create object", "Initialize object", "Clean up resources", "Copy object"], answer: "Clean up resources" },
      { question: "What is function overloading?", options: ["Too many functions", "Multiple functions with same name", "Recursive function", "Virtual function"], answer: "Multiple functions with same name" },
      { question: "What is the difference between struct and class?", options: ["No difference", "Default access: struct is public, class is private", "struct is faster", "class supports inheritance"], answer: "Default access: struct is public, class is private" },
      { question: "What does 'virtual' keyword do?", options: ["Makes variable virtual", "Enables runtime polymorphism", "Creates virtual memory", "Defines pure virtual function"], answer: "Enables runtime polymorphism" },
      { question: "What is a reference variable?", options: ["A pointer", "An alias for another variable", "A constant", "A global variable"], answer: "An alias for another variable" },
      { question: "What is copy constructor?", options: ["Copies memory", "Creates object from another object", "Copies function", "Duplicates class"], answer: "Creates object from another object" },
      { question: "What does 'static' keyword do in a class?", options: ["Makes member shared across instances", "Makes member constant", "Makes member private", "Makes member virtual"], answer: "Makes member shared across instances" },
      { question: "What is operator overloading?", options: ["Too many operators", "Defining custom behavior for operators", "Using multiple operators", "Operator precedence"], answer: "Defining custom behavior for operators" },
      { question: "What is inheritance in C++?", options: ["Variable passing", "Class deriving from another class", "Function calling", "Memory allocation"], answer: "Class deriving from another class" },
      { question: "What is a template in C++?", options: ["Design pattern", "Generic programming feature", "Documentation", "Code generator"], answer: "Generic programming feature" }
    ],
    advanced: [
      { question: "What is RAII principle?", options: ["Random Access Iteration", "Resource Acquisition Is Initialization", "Recursive Algorithm Implementation", "Runtime Allocation Interface"], answer: "Resource Acquisition Is Initialization" },
      { question: "What is move semantics?", options: ["Moving objects in memory", "Transferring ownership without copying", "Pointer arithmetic", "Memory allocation"], answer: "Transferring ownership without copying" },
      { question: "What does std::unique_ptr provide?", options: ["Shared ownership", "Exclusive ownership", "Weak reference", "Raw pointer wrapper"], answer: "Exclusive ownership" },
      { question: "What is perfect forwarding?", options: ["Fast function calls", "Preserving value category in templates", "Error-free forwarding", "Reference forwarding"], answer: "Preserving value category in templates" },
      { question: "What is the purpose of constexpr?", options: ["Compile-time evaluation", "Constant expression", "Both compile-time evaluation and constant expression", "Runtime optimization"], answer: "Both compile-time evaluation and constant expression" },
      { question: "What is SFINAE?", options: ["Substitution Failure Is Not An Error", "Standard Function Interface", "Static Function Analysis", "Smart Pointer Implementation"], answer: "Substitution Failure Is Not An Error" },
      { question: "What does std::forward do?", options: ["Moves object forward", "Preserves value category", "Forwards pointer", "Advances iterator"], answer: "Preserves value category" },
      { question: "What is the difference between std::move and std::forward?", options: ["No difference", "move unconditionally casts to rvalue, forward conditionally", "forward is faster", "move is for pointers"], answer: "move unconditionally casts to rvalue, forward conditionally" },
      { question: "What is variadic template?", options: ["Variable template", "Template with variable parameters", "Template variable", "Variant template"], answer: "Template with variable parameters" },
      { question: "What is a pure virtual function?", options: ["= 0 function in base class", "Virtual function without body", "Abstract function", "All of these"], answer: "All of these" },
      { question: "What does RVO stand for?", options: ["Random Value Optimization", "Return Value Optimization", "Reference Value Object", "Runtime Virtual Operation"], answer: "Return Value Optimization" },
      { question: "What is the purpose of std::invoke?", options: ["Invokes constructor", "Uniformly calls callable objects", "Invokes destructor", "Calls virtual function"], answer: "Uniformly calls callable objects" }
    ]
  },
  C: {
    beginner: [
      { question: "What is the correct syntax for printf?", options: ["print('text')", "printf('text')", "cout << 'text'", "console.log('text')"], answer: "printf('text')" },
      { question: "Which header file is needed for printf?", options: ["#include <iostream>", "#include <stdio.h>", "#include <stdlib.h>", "#include <string.h>"], answer: "#include <stdio.h>" },
      { question: "How do you declare an integer?", options: ["int x;", "integer x;", "var x;", "x: int;"], answer: "int x;" },
      { question: "What is the format specifier for integer?", options: ["%s", "%d", "%f", "%c"], answer: "%d" },
      { question: "How do you get input from user?", options: ["scanf()", "input()", "cin", "read()"], answer: "scanf()" },
      { question: "What symbol is used for address-of operator?", options: ["*", "&", "@", "#"], answer: "&" },
      { question: "How do you create an array?", options: ["int arr[5];", "array<int> arr(5);", "int[] arr = new int[5];", "arr = [1,2,3,4,5]"], answer: "int arr[5];" },
      { question: "What is the entry point function?", options: ["start()", "main()", "begin()", "init()"], answer: "main()" },
      { question: "What ends a statement in C?", options: [".", ",", ";", ":"], answer: ";" },
      { question: "How do you create a single-line comment?", options: ["#", "//", "/*", "<!--"], answer: "//" },
      { question: "What is the size of char?", options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], answer: "1 byte" },
      { question: "Which function is used to allocate memory?", options: ["alloc()", "malloc()", "new()", "memory()"], answer: "malloc()" }
    ],
    intermediate: [
      { question: "What is a pointer?", options: ["A data type", "Variable holding memory address", "A function", "An array"], answer: "Variable holding memory address" },
      { question: "What does * operator do with pointers?", options: ["Gets address", "Dereferences pointer", "Multiplies", "Allocates memory"], answer: "Dereferences pointer" },
      { question: "What is the difference between malloc and calloc?", options: ["No difference", "calloc initializes to zero", "malloc is faster", "calloc is deprecated"], answer: "calloc initializes to zero" },
      { question: "What is a structure in C?", options: ["A loop", "User-defined data type", "A function", "An array"], answer: "User-defined data type" },
      { question: "How do you access structure members?", options: [".", "->", "Both . and ->", "::"], answer: "Both . and ->" },
      { question: "What is typedef used for?", options: ["Defining types", "Creating type aliases", "Type casting", "Type checking"], answer: "Creating type aliases" },
      { question: "What does sizeof operator return?", options: ["Size in bytes", "Number of elements", "Memory address", "Type name"], answer: "Size in bytes" },
      { question: "What is a function pointer?", options: ["Pointer to function code", "Function returning pointer", "Pointer parameter", "Array of pointers"], answer: "Pointer to function code" },
      { question: "What does static keyword do for variables?", options: ["Makes constant", "Preserves value between calls", "Makes global", "Makes private"], answer: "Preserves value between calls" },
      { question: "What is recursion?", options: ["Loop", "Function calling itself", "Multiple functions", "Nested functions"], answer: "Function calling itself" },
      { question: "What does realloc do?", options: ["Allocates memory", "Resizes allocated memory", "Frees memory", "Copies memory"], answer: "Resizes allocated memory" },
      { question: "What is a union in C?", options: ["Combined structures", "Type sharing same memory", "Array of structures", "Linked structures"], answer: "Type sharing same memory" }
    ],
    advanced: [
      { question: "What is undefined behavior?", options: ["Compilation error", "Unpredictable program behavior", "Runtime error", "Logical error"], answer: "Unpredictable program behavior" },
      { question: "What is volatile keyword used for?", options: ["Variable can change unexpectedly", "Temporary variable", "Fast variable", "Protected variable"], answer: "Variable can change unexpectedly" },
      { question: "What is the purpose of restrict keyword?", options: ["Restricts access", "Optimization hint for pointers", "Limits scope", "Prevents modification"], answer: "Optimization hint for pointers" },
      { question: "What is a memory leak?", options: ["Memory error", "Unreleased allocated memory", "Memory overflow", "Memory corruption"], answer: "Unreleased allocated memory" },
      { question: "What does the preprocessor do?", options: ["Processes before compilation", "Optimizes code", "Links libraries", "Executes code"], answer: "Processes before compilation" },
      { question: "What is a macro in C?", options: ["Large function", "Preprocessor definition", "Macro function", "Code generator"], answer: "Preprocessor definition" },
      { question: "What is the difference between #define and const?", options: ["No difference", "#define is preprocessor, const is typed", "#define is faster", "const is preprocessor"], answer: "#define is preprocessor, const is typed" },
      { question: "What is inline assembly?", options: ["Fast code", "Embedding assembly in C", "Optimized code", "Compiled code"], answer: "Embedding assembly in C" },
      { question: "What is alignment in memory?", options: ["Memory layout", "Data positioned at address divisible by size", "Memory organization", "Cache optimization"], answer: "Data positioned at address divisible by size" },
      { question: "What is the purpose of setjmp/longjmp?", options: ["Setting values", "Non-local jumps", "Exception handling", "Function calls"], answer: "Non-local jumps" },
      { question: "What is a bit field?", options: ["Binary data", "Structure member with specific bit width", "Bit array", "Boolean field"], answer: "Structure member with specific bit width" },
      { question: "What is the purpose of stdint.h?", options: ["Standard integers", "Fixed-width integer types", "Integer operations", "Integer limits"], answer: "Fixed-width integer types" }
    ]
  },
  Java: {
    beginner: [
      { question: "How do you output text in Java?", options: ["print('Hello')", "System.out.println('Hello')", "console.log('Hello')", "printf('Hello')"], answer: "System.out.println('Hello')" },
      { question: "What is the entry point of a Java program?", options: ["start()", "main()", "begin()", "run()"], answer: "main()" },
      { question: "Which keyword is used to create a class?", options: ["class", "Class", "struct", "object"], answer: "class" },
      { question: "How do you create a variable in Java?", options: ["var x = 5", "int x = 5", "x = 5", "integer x = 5"], answer: "int x = 5" },
      { question: "What is the extension of Java files?", options: [".java", ".class", ".jar", ".jav"], answer: ".java" },
      { question: "What is the default value of a boolean in Java?", options: ["true", "false", "null", "0"], answer: "false" },
      { question: "How do you declare an array in Java?", options: ["int[] arr;", "array<int> arr;", "arr[] = new int[5];", "int arr[] = new int[5];"], answer: "int[] arr;" },
      { question: "Which method is used to convert a string to an integer?", options: ["Integer.parseInt()", "String.toInt()", "convertToInt()", "Integer.toInt()"], answer: "Integer.parseInt()" },
      { question: "Which keyword is used for inheritance in Java?", options: ["extends", "inherits", "super", "implements"], answer: "extends" },
      { question: "Which of the following is not a valid access modifier in Java?", options: ["public", "private", "protected", "secure"], answer: "secure" },
      { question: "Which method is used to get the length of an array in Java?", options: ["length()", "getSize()", "size()", "length"], answer: "length" },
      { question: "How do you create a comment in Java?", options: ["//", "#", "/*", "// comment"], answer: "//" }
    ],
    intermediate: [
      { question: "What is method overloading?", options: ["Too many methods", "Same method name, different parameters", "Recursive method", "Virtual method"], answer: "Same method name, different parameters" },
      { question: "What is the difference between == and .equals()?", options: ["No difference", "== checks reference, .equals() checks content", "== is faster", ".equals() is deprecated"], answer: "== checks reference, .equals() checks content" },
      { question: "What is an interface?", options: ["A class", "Contract defining methods", "Abstract class", "Implementation"], answer: "Contract defining methods" },
      { question: "What does 'static' keyword mean?", options: ["Unchangeable", "Belongs to class, not instance", "Constant", "Private"], answer: "Belongs to class, not instance" },
      { question: "What is exception handling?", options: ["Error prevention", "try-catch mechanism", "Error logging", "Debugging"], answer: "try-catch mechanism" },
      { question: "What is the purpose of 'super' keyword?", options: ["Super class", "Refers to parent class", "Special method", "Static reference"], answer: "Refers to parent class" },
      { question: "What is polymorphism?", options: ["Multiple forms", "Same interface, different implementations", "Multiple inheritance", "Many methods"], answer: "Same interface, different implementations" },
      { question: "What does 'abstract' keyword do?", options: ["Makes class/method incomplete", "Makes private", "Makes static", "Makes final"], answer: "Makes class/method incomplete" },
      { question: "What is encapsulation?", options: ["Data hiding", "Wrapping data and methods", "Both data hiding and wrapping", "Inheritance"], answer: "Both data hiding and wrapping" },
      { question: "What is a constructor?", options: ["Destructor", "Special method to initialize object", "Class builder", "Object creator"], answer: "Special method to initialize object" },
      { question: "What does 'this' keyword refer to?", options: ["Static context", "Current instance", "Parent class", "Global object"], answer: "Current instance" },
      { question: "What is the purpose of 'finally' block?", options: ["Final code", "Always executes after try-catch", "Handles exceptions", "Ends program"], answer: "Always executes after try-catch" }
    ],
    advanced: [
      { question: "What is the difference between 'final' and 'finally' in Java?", options: ["final is for constants, finally is for exception handling", "final is used to prevent inheritance, finally is used to catch exceptions", "final is for methods, finally is for variables", "None of the above"], answer: "final is for constants, finally is for exception handling" },
      { question: "What is the purpose of the 'transient' keyword?", options: ["To mark a variable as not serializable", "To mark a variable as final", "To prevent a variable from being modified", "To indicate a method is deprecated"], answer: "To mark a variable as not serializable" },
      { question: "What is the difference between '==' and '.equals()' in Java?", options: ["'==' compares memory addresses, '.equals()' compares content", "'==' compares both memory addresses and content", "Both compare memory addresses", "Both compare content"], answer: "'==' compares memory addresses, '.equals()' compares content" },
      { question: "What is the purpose of 'super' in Java?", options: ["To call the parent class constructor", "To call the child class constructor", "To refer to a static method", "To create an object of the parent class"], answer: "To call the parent class constructor" },
      { question: "Which collection class implements the Map interface?", options: ["ArrayList", "HashMap", "LinkedList", "TreeSet"], answer: "HashMap" },
      { question: "What is the purpose of the 'volatile' keyword in Java?", options: ["Indicates that a variable may be modified by multiple threads", "Indicates that a method is deprecated", "Indicates a constant value", "Indicates the variable should not be serialized"], answer: "Indicates that a variable may be modified by multiple threads" },
      { question: "What does 'synchronized' keyword do in Java?", options: ["Marks a method or block as thread-safe", "Marks a variable as immutable", "Defines a constant", "Creates a thread"], answer: "Marks a method or block as thread-safe" },
      { question: "What is the difference between 'abstract' class and 'interface' in Java?", options: ["An abstract class can have both abstract and non-abstract methods, while an interface can only have abstract methods", "Abstract class supports multiple inheritance, interface does not", "Interfaces can have constructors, abstract classes cannot", "An abstract class cannot be instantiated, interfaces can"], answer: "An abstract class can have both abstract and non-abstract methods, while an interface can only have abstract methods" },
      { question: "What is the use of 'this' keyword in Java?", options: ["Refers to the current instance of a class", "Refers to the parent class", "Refers to a method", "None of the above"], answer: "Refers to the current instance of a class" },
      { question: "What is the 'equals()' method used for in Java?", options: ["Comparing objects for equality based on memory address", "Comparing objects for equality based on content", "Checking if two objects are identical", "Checking if an object is null"], answer: "Comparing objects for equality based on content" },
      { question: "What is the use of the 'clone()' method in Java?", options: ["To create a new object with the same value as the original object", "To compare two objects", "To delete an object", "To assign an object to a new reference"], answer: "To create a new object with the same value as the original object" }
    ]
  }
};

// Helper functions
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const getRandomQuestions = (language, level, count = 10) => {
  const questions = quizData[language]?.[level];
  if (!questions) return [];
  const shuffled = shuffleArray(questions);
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

// Export everything
export { quizData, getRandomQuestions, shuffleArray };
