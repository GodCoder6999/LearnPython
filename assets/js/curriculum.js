/* PyPath curriculum data.
   All videoId values were verified against the YouTube oEmbed API. */

const CURRICULUM = {
  title: "PyPath",
  tagline: "Python from zero to backend engineer",
  tracks: [
    {
      id: "m01",
      title: "Getting Started",
      level: "Beginner",
      blurb: "Install Python, run your first program, understand how the interpreter works.",
      lessons: [
        {
          id: "l0101",
          title: "Install and set up Python",
          videoId: "YYXdXT2l-Gg",
          author: "Corey Schafer",
          summary: "Install Python on Windows/macOS, add it to PATH, and run scripts from a terminal and an editor.",
          notes: [
            "Always check `python --version` after install.",
            "On Windows tick “Add Python to PATH” in the installer.",
            "`python file.py` runs a script; bare `python` opens the REPL."
          ],
          exercises: [
            {
              id: "e010101",
              title: "Hello, PyPath",
              prompt: "Print exactly `Hello, PyPath!` — nothing else.",
              starter: "# Print the greeting below\n",
              tests: "import sys\nassert _stdout.strip() == 'Hello, PyPath!', f'Expected \"Hello, PyPath!\", got {_stdout.strip()!r}'",
              solution: "print('Hello, PyPath!')"
            },
            {
              id: "e010102",
              title: "Interpreter version",
              prompt: "Create a variable `major` holding the major version of the running Python (an int). Use the `sys` module.",
              starter: "import sys\n\nmajor = ...\n",
              tests: "assert isinstance(major, int), 'major must be an int'\nassert major == 3, 'This course targets Python 3'",
              solution: "import sys\nmajor = sys.version_info.major"
            }
          ]
        },
        {
          id: "l0102",
          title: "Python in one hour (crash course)",
          videoId: "kqtD5dpn9C8",
          author: "Programming with Mosh",
          summary: "A fast end-to-end tour so the rest of the course has context: variables, conditions, loops, functions.",
          notes: [
            "Watch once at 1x without coding, then again while typing.",
            "Do not memorise — you will drill each topic later."
          ],
          exercises: [
            {
              id: "e010201",
              title: "Variables and types",
              prompt: "Set `name` to your name (a str), `age` to an int, and `height_m` to a float. Then print `name` and `age` separated by a space.",
              starter: "name = ...\nage = ...\nheight_m = ...\n\nprint(name, age)\n",
              tests: "assert isinstance(name, str) and name, 'name must be a non-empty string'\nassert isinstance(age, int), 'age must be an int'\nassert isinstance(height_m, float), 'height_m must be a float'\nassert str(age) in _stdout, 'age should be printed'",
              solution: "name = 'Ada'\nage = 36\nheight_m = 1.7\nprint(name, age)"
            }
          ]
        },
        {
          id: "l0103",
          title: "Full beginner course (4h reference)",
          videoId: "rfscVS0vtbw",
          author: "freeCodeCamp.org",
          summary: "Long-form reference course. Treat it as a textbook: jump to the chapter you are stuck on.",
          notes: ["Use the video chapters as an index. Don't binge it."],
          exercises: []
        }
      ]
    },

    {
      id: "m02",
      title: "Core Data Types",
      level: "Beginner",
      blurb: "Strings, numbers, booleans — and the operations you will use every day.",
      lessons: [
        {
          id: "l0201",
          title: "Strings",
          videoId: "k9TUPpGqYTo",
          author: "Corey Schafer",
          summary: "Quotes, escapes, indexing, slicing, common methods, concatenation and formatting.",
          notes: [
            "Strings are immutable — methods return new strings.",
            "`len(s)`, `s.upper()`, `s.strip()`, `s.replace(a, b)`, `s.split(sep)` cover most daily work."
          ],
          exercises: [
            {
              id: "e020101",
              title: "Normalise a name",
              prompt: "Write `normalise(raw)` that strips surrounding whitespace and returns the name in Title Case. `'  ada LOVELACE '` -> `'Ada Lovelace'`.",
              starter: "def normalise(raw):\n    ...\n",
              tests: "assert normalise('  ada LOVELACE ') == 'Ada Lovelace'\nassert normalise('GRACE hopper') == 'Grace Hopper'\nassert normalise('linus') == 'Linus'",
              solution: "def normalise(raw):\n    return raw.strip().title()"
            },
            {
              id: "e020102",
              title: "Initials",
              prompt: "Write `initials(full_name)` returning uppercase initials joined by dots, e.g. `'ada lovelace'` -> `'A.L'`.",
              starter: "def initials(full_name):\n    ...\n",
              tests: "assert initials('ada lovelace') == 'A.L'\nassert initials('Guido van Rossum') == 'G.V.R'\nassert initials('cher') == 'C'",
              solution: "def initials(full_name):\n    return '.'.join(p[0].upper() for p in full_name.split())"
            },
            {
              id: "e020103",
              title: "Palindrome check",
              prompt: "Write `is_palindrome(s)` that ignores case, spaces and punctuation. `'A man, a plan, a canal: Panama'` -> `True`.",
              starter: "def is_palindrome(s):\n    ...\n",
              tests: "assert is_palindrome('A man, a plan, a canal: Panama') is True\nassert is_palindrome('hello') is False\nassert is_palindrome('') is True",
              solution: "def is_palindrome(s):\n    cleaned = ''.join(ch.lower() for ch in s if ch.isalnum())\n    return cleaned == cleaned[::-1]"
            }
          ]
        },
        {
          id: "l0202",
          title: "Integers and floats",
          videoId: "khKv-8q7YmY",
          author: "Corey Schafer",
          summary: "Arithmetic operators, integer vs float division, casting, and floating point surprises.",
          notes: [
            "`/` always gives a float; `//` floors; `%` is the remainder.",
            "`0.1 + 0.2 != 0.3` — use `round()` or `decimal` for money."
          ],
          exercises: [
            {
              id: "e020201",
              title: "Seconds to clock",
              prompt: "Write `clock(total_seconds)` returning `'H:MM:SS'` with zero-padded minutes and seconds. `3725` -> `'1:02:05'`.",
              starter: "def clock(total_seconds):\n    ...\n",
              tests: "assert clock(3725) == '1:02:05'\nassert clock(0) == '0:00:00'\nassert clock(59) == '0:00:59'\nassert clock(86399) == '23:59:59'",
              solution: "def clock(total_seconds):\n    h, rem = divmod(total_seconds, 3600)\n    m, s = divmod(rem, 60)\n    return f'{h}:{m:02d}:{s:02d}'"
            },
            {
              id: "e020202",
              title: "Safe average",
              prompt: "Write `average(numbers)` returning the mean rounded to 2 decimals, or `0.0` for an empty list.",
              starter: "def average(numbers):\n    ...\n",
              tests: "assert average([1, 2, 3]) == 2.0\nassert average([]) == 0.0\nassert average([1, 2]) == 1.5\nassert average([1, 1, 2]) == 1.33",
              solution: "def average(numbers):\n    if not numbers:\n        return 0.0\n    return round(sum(numbers) / len(numbers), 2)"
            }
          ]
        },
        {
          id: "l0203",
          title: "f-strings and formatting",
          videoId: "nghuHvKLhJA",
          author: "Corey Schafer",
          summary: "Modern string interpolation: expressions inside braces, padding, precision, alignment.",
          notes: [
            "`f'{value:.2f}'` fixes decimals, `f'{value:>10}'` right-aligns, `f'{n:,}'` adds thousand separators.",
            "`f'{expr=}'` prints both the expression and its value — great for debugging."
          ],
          exercises: [
            {
              id: "e020301",
              title: "Receipt line",
              prompt: "Write `line(item, qty, price)` returning the item left-padded to 12 chars, qty right-aligned in 3, and total price with 2 decimals prefixed by `$`. `line('Coffee', 2, 3.5)` -> `'Coffee        2   $7.00'`.",
              starter: "def line(item, qty, price):\n    ...\n",
              tests: "assert line('Coffee', 2, 3.5) == 'Coffee        2   $7.00'\nassert line('Tea', 1, 2.0) == 'Tea           1   $2.00'",
              solution: "def line(item, qty, price):\n    return f'{item:<12}{qty:>3}   ${qty * price:.2f}'"
            }
          ]
        },
        {
          id: "l0204",
          title: "Advanced string formatting",
          videoId: "vTX3IwquFkc",
          author: "Corey Schafer",
          summary: "Formatting dicts, lists, numbers and dates inside format specs.",
          notes: ["Format specs are a mini-language shared by `format()`, f-strings and `str.format`."],
          exercises: []
        }
      ]
    },

    {
      id: "m03",
      title: "Control Flow",
      level: "Beginner",
      blurb: "Decisions and repetition — the two things every program does.",
      lessons: [
        {
          id: "l0301",
          title: "Conditionals and booleans",
          videoId: "DZwmZ8Usvnk",
          author: "Corey Schafer",
          summary: "if / elif / else, comparison and logical operators, truthiness, `is` vs `==`.",
          notes: [
            "Empty containers, `0`, `''` and `None` are falsy.",
            "Use `is` only for `None`, `True`, `False` — never for values."
          ],
          exercises: [
            {
              id: "e030101",
              title: "FizzBuzz value",
              prompt: "Write `fizzbuzz(n)` returning `'FizzBuzz'` for multiples of 15, `'Fizz'` for 3, `'Buzz'` for 5, otherwise `str(n)`.",
              starter: "def fizzbuzz(n):\n    ...\n",
              tests: "assert fizzbuzz(15) == 'FizzBuzz'\nassert fizzbuzz(9) == 'Fizz'\nassert fizzbuzz(10) == 'Buzz'\nassert fizzbuzz(7) == '7'",
              solution: "def fizzbuzz(n):\n    if n % 15 == 0:\n        return 'FizzBuzz'\n    if n % 3 == 0:\n        return 'Fizz'\n    if n % 5 == 0:\n        return 'Buzz'\n    return str(n)"
            },
            {
              id: "e030102",
              title: "Grade bands",
              prompt: "Write `grade(score)`: >=90 'A', >=80 'B', >=70 'C', >=60 'D', else 'F'. Raise `ValueError` if score is outside 0-100.",
              starter: "def grade(score):\n    ...\n",
              tests: "assert grade(95) == 'A'\nassert grade(80) == 'B'\nassert grade(60) == 'D'\nassert grade(0) == 'F'\ntry:\n    grade(101)\n    raise AssertionError('should raise ValueError for 101')\nexcept ValueError:\n    pass",
              solution: "def grade(score):\n    if not 0 <= score <= 100:\n        raise ValueError('score out of range')\n    for cutoff, letter in ((90, 'A'), (80, 'B'), (70, 'C'), (60, 'D')):\n        if score >= cutoff:\n            return letter\n    return 'F'"
            }
          ]
        },
        {
          id: "l0302",
          title: "Loops and iteration",
          videoId: "6iF8Xb7Z3wQ",
          author: "Corey Schafer",
          summary: "for over iterables, while, break/continue, `range`, `enumerate`, loop-else.",
          notes: [
            "Loop over the thing, not over indices: `for item in items`.",
            "Need the index too? `for i, item in enumerate(items)`."
          ],
          exercises: [
            {
              id: "e030201",
              title: "Sum of evens",
              prompt: "Write `sum_evens(numbers)` returning the sum of even numbers only.",
              starter: "def sum_evens(numbers):\n    ...\n",
              tests: "assert sum_evens([1, 2, 3, 4]) == 6\nassert sum_evens([]) == 0\nassert sum_evens([1, 3, 5]) == 0",
              solution: "def sum_evens(numbers):\n    return sum(n for n in numbers if n % 2 == 0)"
            },
            {
              id: "e030202",
              title: "First duplicate",
              prompt: "Write `first_duplicate(items)` returning the first value that appears twice, or `None`.",
              starter: "def first_duplicate(items):\n    ...\n",
              tests: "assert first_duplicate([1, 2, 3, 2, 1]) == 2\nassert first_duplicate([1, 2, 3]) is None\nassert first_duplicate(['a', 'b', 'a']) == 'a'",
              solution: "def first_duplicate(items):\n    seen = set()\n    for item in items:\n        if item in seen:\n            return item\n        seen.add(item)\n    return None"
            },
            {
              id: "e030203",
              title: "Collatz steps",
              prompt: "Write `collatz_steps(n)` counting how many steps to reach 1 (even -> n//2, odd -> 3n+1). `collatz_steps(1)` is 0.",
              starter: "def collatz_steps(n):\n    ...\n",
              tests: "assert collatz_steps(1) == 0\nassert collatz_steps(2) == 1\nassert collatz_steps(6) == 8\nassert collatz_steps(27) == 111",
              solution: "def collatz_steps(n):\n    steps = 0\n    while n != 1:\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n        steps += 1\n    return steps"
            }
          ]
        }
      ]
    },

    {
      id: "m04",
      title: "Functions and Modules",
      level: "Beginner",
      blurb: "Package logic into reusable units and split code across files.",
      lessons: [
        {
          id: "l0401",
          title: "Functions",
          videoId: "9Os0o3wzS_I",
          author: "Corey Schafer",
          summary: "def, arguments, defaults, *args/**kwargs, return values, docstrings.",
          notes: [
            "Never use a mutable default (`def f(items=[])`) — it is shared across calls.",
            "A function with no `return` returns `None`."
          ],
          exercises: [
            {
              id: "e040101",
              title: "Flexible greeter",
              prompt: "Write `greet(name, greeting='Hello', punctuation='!')` returning e.g. `'Hello, Ada!'`.",
              starter: "def greet(name, greeting='Hello', punctuation='!'):\n    ...\n",
              tests: "assert greet('Ada') == 'Hello, Ada!'\nassert greet('Ada', 'Hi') == 'Hi, Ada!'\nassert greet('Ada', punctuation='.') == 'Hello, Ada.'",
              solution: "def greet(name, greeting='Hello', punctuation='!'):\n    return f'{greeting}, {name}{punctuation}'"
            },
            {
              id: "e040102",
              title: "Mutable default trap",
              prompt: "Write `append_item(item, bucket=None)` that appends to `bucket` and returns it — but creates a fresh list each call when `bucket` is not given.",
              starter: "def append_item(item, bucket=None):\n    ...\n",
              tests: "assert append_item(1) == [1]\nassert append_item(2) == [2], 'default list leaked between calls'\nexisting = [0]\nassert append_item(1, existing) == [0, 1]",
              solution: "def append_item(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket"
            },
            {
              id: "e040103",
              title: "Sum any number of args",
              prompt: "Write `total(*numbers, scale=1)` returning the sum multiplied by `scale`.",
              starter: "def total(*numbers, scale=1):\n    ...\n",
              tests: "assert total(1, 2, 3) == 6\nassert total(1, 2, scale=10) == 30\nassert total() == 0",
              solution: "def total(*numbers, scale=1):\n    return sum(numbers) * scale"
            }
          ]
        },
        {
          id: "l0402",
          title: "Variable scope (LEGB)",
          videoId: "QVdf0LgmICw",
          author: "Corey Schafer",
          summary: "Local, Enclosing, Global, Built-in lookup order, plus `global` and `nonlocal`.",
          notes: ["Assigning to a name inside a function makes it local unless declared `global`/`nonlocal`."],
          exercises: [
            {
              id: "e040201",
              title: "Counter with closure",
              prompt: "Write `make_counter()` returning a function that returns 1, 2, 3... on successive calls. Use `nonlocal`.",
              starter: "def make_counter():\n    ...\n",
              tests: "c = make_counter()\nassert c() == 1\nassert c() == 2\nd = make_counter()\nassert d() == 1, 'counters must be independent'",
              solution: "def make_counter():\n    count = 0\n    def counter():\n        nonlocal count\n        count += 1\n        return count\n    return counter"
            }
          ]
        },
        {
          id: "l0403",
          title: "Modules and the standard library",
          videoId: "CqvZ3vGoGs0",
          author: "Corey Schafer",
          summary: "import forms, `__name__ == '__main__'`, sys.path, and touring the stdlib.",
          notes: ["Prefer `from module import name` for a few names; avoid `import *`."],
          exercises: [
            {
              id: "e040301",
              title: "Use the math module",
              prompt: "Write `hypotenuse(a, b)` using `math` and return the result rounded to 3 decimals.",
              starter: "import math\n\ndef hypotenuse(a, b):\n    ...\n",
              tests: "assert hypotenuse(3, 4) == 5.0\nassert hypotenuse(1, 1) == 1.414",
              solution: "import math\n\ndef hypotenuse(a, b):\n    return round(math.hypot(a, b), 3)"
            }
          ]
        },
        {
          id: "l0404",
          title: "pip and packages",
          videoId: "U2ZN104hIcc",
          author: "Corey Schafer",
          summary: "Installing, listing, freezing and upgrading third-party packages.",
          notes: ["`pip freeze > requirements.txt` pins your environment; `pip install -r requirements.txt` restores it."],
          exercises: []
        },
        {
          id: "l0405",
          title: "Virtual environments",
          videoId: "N5vscPTWKOk",
          author: "Corey Schafer",
          summary: "Why every project gets its own isolated interpreter and package set.",
          notes: [
            "`python -m venv .venv` then activate it before installing anything.",
            "Never commit `.venv/` — commit `requirements.txt` instead."
          ],
          exercises: []
        }
      ]
    },

    {
      id: "m05",
      title: "Data Structures",
      level: "Intermediate",
      blurb: "Lists, tuples, sets, dicts — picking the right one is half of performance.",
      lessons: [
        {
          id: "l0501",
          title: "Lists, tuples and sets",
          videoId: "W8KRzm-HUcc",
          author: "Corey Schafer",
          summary: "Mutability, ordering, membership cost, and when each container wins.",
          notes: [
            "`in` on a list is O(n); on a set it is O(1).",
            "Tuples are hashable, so they can be dict keys and set members."
          ],
          exercises: [
            {
              id: "e050101",
              title: "Dedupe, keep order",
              prompt: "Write `dedupe(items)` removing duplicates while preserving first-seen order.",
              starter: "def dedupe(items):\n    ...\n",
              tests: "assert dedupe([1, 2, 1, 3, 2]) == [1, 2, 3]\nassert dedupe([]) == []\nassert dedupe(['b', 'a', 'b']) == ['b', 'a']",
              solution: "def dedupe(items):\n    seen = set()\n    out = []\n    for item in items:\n        if item not in seen:\n            seen.add(item)\n            out.append(item)\n    return out"
            },
            {
              id: "e050102",
              title: "Set algebra",
              prompt: "Write `common_and_unique(a, b)` returning a tuple `(sorted_common, sorted_only_in_a)`.",
              starter: "def common_and_unique(a, b):\n    ...\n",
              tests: "assert common_and_unique([1,2,3], [2,3,4]) == ([2,3], [1])\nassert common_and_unique([], [1]) == ([], [])",
              solution: "def common_and_unique(a, b):\n    sa, sb = set(a), set(b)\n    return (sorted(sa & sb), sorted(sa - sb))"
            }
          ]
        },
        {
          id: "l0502",
          title: "Dictionaries",
          videoId: "daefaLgNkw0",
          author: "Corey Schafer",
          summary: "Key-value storage, `get`, `setdefault`, iteration, nested dicts.",
          notes: [
            "`d.get(k, default)` never raises; `d[k]` raises `KeyError`.",
            "Dicts preserve insertion order in Python 3.7+."
          ],
          exercises: [
            {
              id: "e050201",
              title: "Word frequency",
              prompt: "Write `word_count(text)` returning a dict of lowercase word -> count. Split on whitespace, strip punctuation `.,!?`.",
              starter: "def word_count(text):\n    ...\n",
              tests: "assert word_count('a b a') == {'a': 2, 'b': 1}\nassert word_count('Hi, hi! Bye.') == {'hi': 2, 'bye': 1}\nassert word_count('') == {}",
              solution: "def word_count(text):\n    counts = {}\n    for word in text.split():\n        word = word.strip('.,!?').lower()\n        if word:\n            counts[word] = counts.get(word, 0) + 1\n    return counts"
            },
            {
              id: "e050202",
              title: "Group by key",
              prompt: "Write `group_by_first_letter(words)` returning dict letter -> list of words in original order.",
              starter: "def group_by_first_letter(words):\n    ...\n",
              tests: "assert group_by_first_letter(['apple','avocado','beet']) == {'a': ['apple','avocado'], 'b': ['beet']}\nassert group_by_first_letter([]) == {}",
              solution: "def group_by_first_letter(words):\n    groups = {}\n    for word in words:\n        groups.setdefault(word[0], []).append(word)\n    return groups"
            },
            {
              id: "e050203",
              title: "Invert a mapping",
              prompt: "Write `invert(d)` returning value -> list of keys that mapped to it, keys sorted.",
              starter: "def invert(d):\n    ...\n",
              tests: "assert invert({'a': 1, 'b': 1, 'c': 2}) == {1: ['a','b'], 2: ['c']}\nassert invert({}) == {}",
              solution: "def invert(d):\n    out = {}\n    for key in sorted(d):\n        out.setdefault(d[key], []).append(key)\n    return out"
            }
          ]
        },
        {
          id: "l0503",
          title: "Slicing lists and strings",
          videoId: "ajrtAuDg3yw",
          author: "Corey Schafer",
          summary: "start:stop:step, negative indices, reversing, copying.",
          notes: ["`s[::-1]` reverses; `lst[:]` makes a shallow copy."],
          exercises: [
            {
              id: "e050301",
              title: "Chunk a list",
              prompt: "Write `chunks(items, size)` returning a list of lists of at most `size` items.",
              starter: "def chunks(items, size):\n    ...\n",
              tests: "assert chunks([1,2,3,4,5], 2) == [[1,2],[3,4],[5]]\nassert chunks([], 3) == []\nassert chunks([1,2,3], 5) == [[1,2,3]]",
              solution: "def chunks(items, size):\n    return [items[i:i + size] for i in range(0, len(items), size)]"
            }
          ]
        },
        {
          id: "l0504",
          title: "Sorting",
          videoId: "D3JvDWO-BY4",
          author: "Corey Schafer",
          summary: "`sorted` vs `.sort()`, `key=` functions, `reverse=`, sorting objects.",
          notes: ["`key=` receives one element and returns what to compare. Tuples make multi-level sorts easy."],
          exercises: [
            {
              id: "e050401",
              title: "Sort records",
              prompt: "Write `rank(people)` sorting a list of dicts by `score` descending, then `name` ascending, returning a list of names.",
              starter: "def rank(people):\n    ...\n",
              tests: "data = [{'name':'b','score':5},{'name':'a','score':5},{'name':'c','score':9}]\nassert rank(data) == ['c','a','b']\nassert rank([]) == []",
              solution: "def rank(people):\n    ordered = sorted(people, key=lambda p: (-p['score'], p['name']))\n    return [p['name'] for p in ordered]"
            }
          ]
        },
        {
          id: "l0505",
          title: "Comprehensions",
          videoId: "3dt4OGnU5sM",
          author: "Corey Schafer",
          summary: "List, dict and set comprehensions plus generator expressions.",
          notes: [
            "Readability first: if it needs two conditions and a nested loop, write a normal loop.",
            "Generator expressions `(x for x in ...)` are lazy and memory-cheap."
          ],
          exercises: [
            {
              id: "e050501",
              title: "Squares of odds",
              prompt: "Using one comprehension, write `odd_squares(n)` returning squares of odd numbers below `n`.",
              starter: "def odd_squares(n):\n    ...\n",
              tests: "assert odd_squares(10) == [1, 9, 25, 49, 81]\nassert odd_squares(0) == []",
              solution: "def odd_squares(n):\n    return [i * i for i in range(n) if i % 2]"
            },
            {
              id: "e050502",
              title: "Dict comprehension",
              prompt: "Write `lengths(words)` returning `{word: len(word)}` for words longer than 3 characters.",
              starter: "def lengths(words):\n    ...\n",
              tests: "assert lengths(['hi','tree','house']) == {'tree': 4, 'house': 5}\nassert lengths([]) == {}",
              solution: "def lengths(words):\n    return {w: len(w) for w in words if len(w) > 3}"
            }
          ]
        },
        {
          id: "l0506",
          title: "Data structures & algorithms (deep dive)",
          videoId: "pkYVOmU3MgA",
          author: "freeCodeCamp.org",
          summary: "Stacks, queues, linked lists, trees, graphs, sorting and searching implemented in Python.",
          notes: ["Interview-critical. Re-implement each structure from scratch once."],
          exercises: [
            {
              id: "e050601",
              title: "Binary search",
              prompt: "Write `bsearch(sorted_list, target)` returning the index or -1. Must be O(log n) — no `.index()`.",
              starter: "def bsearch(sorted_list, target):\n    ...\n",
              tests: "assert bsearch([1,3,5,7,9], 7) == 3\nassert bsearch([1,3,5], 2) == -1\nassert bsearch([], 1) == -1\nassert bsearch([4], 4) == 0",
              solution: "def bsearch(sorted_list, target):\n    lo, hi = 0, len(sorted_list) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if sorted_list[mid] == target:\n            return mid\n        if sorted_list[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1"
            },
            {
              id: "e050602",
              title: "Stack-based bracket matcher",
              prompt: "Write `balanced(s)` returning True if `()[]{}` are correctly nested.",
              starter: "def balanced(s):\n    ...\n",
              tests: "assert balanced('([]{})') is True\nassert balanced('(]') is False\nassert balanced('(') is False\nassert balanced('') is True",
              solution: "def balanced(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in s:\n        if ch in '([{':\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack"
            }
          ]
        }
      ]
    },

    {
      id: "m06",
      title: "Files, Errors and the Stdlib",
      level: "Intermediate",
      blurb: "Talk to the filesystem, survive failures, and reuse batteries that ship with Python.",
      lessons: [
        {
          id: "l0601",
          title: "Reading and writing files",
          videoId: "Uh2ebFW8OYM",
          author: "Corey Schafer",
          summary: "open modes, context managers, reading line by line, writing safely.",
          notes: [
            "Always use `with open(...) as f:` — it closes the file even on exceptions.",
            "Iterate a file object to stream lines instead of `.read()` on big files."
          ],
          exercises: [
            {
              id: "e060101",
              title: "Round-trip a file",
              prompt: "Write `save_and_load(path, lines)` that writes each line, reads the file back, and returns the list of stripped lines.",
              starter: "def save_and_load(path, lines):\n    ...\n",
              tests: "assert save_and_load('/tmp/t.txt', ['a','b']) == ['a','b']\nassert save_and_load('/tmp/t2.txt', []) == []",
              solution: "def save_and_load(path, lines):\n    with open(path, 'w') as f:\n        for line in lines:\n            f.write(line + '\\n')\n    with open(path) as f:\n        return [line.strip() for line in f]"
            }
          ]
        },
        {
          id: "l0602",
          title: "Error handling with try/except",
          videoId: "NIWwJbo-9_8",
          author: "Corey Schafer",
          summary: "Catching specific exceptions, else/finally, raising and chaining.",
          notes: [
            "Catch the narrowest exception you can. Bare `except:` hides bugs.",
            "`finally` always runs — use it for cleanup."
          ],
          exercises: [
            {
              id: "e060201",
              title: "Safe int parse",
              prompt: "Write `to_int(value, default=0)` returning the int, or `default` when conversion fails.",
              starter: "def to_int(value, default=0):\n    ...\n",
              tests: "assert to_int('42') == 42\nassert to_int('abc') == 0\nassert to_int(None, -1) == -1\nassert to_int('7.5', 3) == 3",
              solution: "def to_int(value, default=0):\n    try:\n        return int(value)\n    except (TypeError, ValueError):\n        return default"
            },
            {
              id: "e060202",
              title: "Custom exception",
              prompt: "Define `InsufficientFunds(Exception)` and `withdraw(balance, amount)` that raises it when amount > balance, else returns the new balance.",
              starter: "class InsufficientFunds(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    ...\n",
              tests: "assert withdraw(100, 40) == 60\ntry:\n    withdraw(10, 20)\n    raise AssertionError('should raise InsufficientFunds')\nexcept InsufficientFunds:\n    pass",
              solution: "class InsufficientFunds(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFunds(f'need {amount - balance} more')\n    return balance - amount"
            }
          ]
        },
        {
          id: "l0603",
          title: "The os module",
          videoId: "tJxcKyFMTGo",
          author: "Corey Schafer",
          summary: "Paths, directory walking, environment variables, renaming files.",
          notes: ["Prefer `pathlib.Path` for new code; `os` is still everywhere in older codebases."],
          exercises: []
        },
        {
          id: "l0604",
          title: "Dates and times",
          videoId: "eirjjyP2qcQ",
          author: "Corey Schafer",
          summary: "date, datetime, timedelta, timezones and formatting.",
          notes: ["Store UTC, convert on display. Naive datetimes cause production bugs."],
          exercises: [
            {
              id: "e060401",
              title: "Days between",
              prompt: "Write `days_between(d1, d2)` taking ISO date strings and returning the absolute number of days.",
              starter: "from datetime import date\n\ndef days_between(d1, d2):\n    ...\n",
              tests: "assert days_between('2024-01-01','2024-01-31') == 30\nassert days_between('2024-03-01','2024-02-01') == 29",
              solution: "from datetime import date\n\ndef days_between(d1, d2):\n    a = date.fromisoformat(d1)\n    b = date.fromisoformat(d2)\n    return abs((b - a).days)"
            }
          ]
        },
        {
          id: "l0605",
          title: "CSV files",
          videoId: "q5uM4VKywbA",
          author: "Corey Schafer",
          summary: "csv.reader, csv.DictReader/DictWriter, delimiters and quoting.",
          notes: ["Never parse CSV with `split(',')` — quoted fields will break it."],
          exercises: [
            {
              id: "e060501",
              title: "Parse CSV rows",
              prompt: "Write `parse(text)` using the `csv` module that turns CSV text (with a header) into a list of dicts.",
              starter: "import csv, io\n\ndef parse(text):\n    ...\n",
              tests: "rows = parse('name,age\\nada,36\\ngrace,45\\n')\nassert rows == [{'name':'ada','age':'36'},{'name':'grace','age':'45'}]",
              solution: "import csv, io\n\ndef parse(text):\n    return list(csv.DictReader(io.StringIO(text)))"
            }
          ]
        },
        {
          id: "l0606",
          title: "Regular expressions",
          videoId: "K8L6KVGG-7o",
          author: "Corey Schafer",
          summary: "Pattern syntax, groups, `search`/`findall`/`sub`, and compiling patterns.",
          notes: ["Use raw strings `r'\\d+'`. Test patterns on real data before trusting them."],
          exercises: [
            {
              id: "e060601",
              title: "Extract emails",
              prompt: "Write `emails(text)` returning all email addresses found, in order.",
              starter: "import re\n\ndef emails(text):\n    ...\n",
              tests: "assert emails('a@b.com and c.d@e.org') == ['a@b.com','c.d@e.org']\nassert emails('none here') == []",
              solution: "import re\n\ndef emails(text):\n    return re.findall(r'[\\w.+-]+@[\\w-]+\\.[\\w.]+', text)"
            }
          ]
        },
        {
          id: "l0607",
          title: "Random numbers and data",
          videoId: "KzqSDvzOFNA",
          author: "Corey Schafer",
          summary: "random, choice, sample, shuffle, seeding for reproducibility.",
          notes: ["`random` is not cryptographically safe — use `secrets` for tokens and passwords."],
          exercises: [
            {
              id: "e060701",
              title: "Deterministic shuffle",
              prompt: "Write `shuffled(items, seed)` returning a new shuffled list, reproducible for a given seed. Do not mutate the input.",
              starter: "import random\n\ndef shuffled(items, seed):\n    ...\n",
              tests: "src = [1,2,3,4,5]\na = shuffled(src, 42)\nb = shuffled(src, 42)\nassert a == b, 'same seed must give same order'\nassert sorted(a) == src\nassert src == [1,2,3,4,5], 'input was mutated'",
              solution: "import random\n\ndef shuffled(items, seed):\n    copy = list(items)\n    random.Random(seed).shuffle(copy)\n    return copy"
            }
          ]
        }
      ]
    },

    {
      id: "m07",
      title: "Object-Oriented Python",
      level: "Intermediate",
      blurb: "Model your domain with classes — the backbone of every Python framework.",
      lessons: [
        {
          id: "l0701",
          title: "Classes and instances",
          videoId: "ZDa-Z5JzLYM",
          author: "Corey Schafer",
          summary: "`__init__`, instance attributes, methods and `self`.",
          notes: ["`self` is just the instance passed as the first argument — nothing magic."],
          exercises: [
            {
              id: "e070101",
              title: "Employee class",
              prompt: "Write class `Employee` with `first`, `last`, `pay`; properties are plain attributes. Add `email` attribute `first.last@company.com` (lowercase) and method `fullname()`.",
              starter: "class Employee:\n    ...\n",
              tests: "e = Employee('Ada', 'Lovelace', 100)\nassert e.fullname() == 'Ada Lovelace'\nassert e.email == 'ada.lovelace@company.com'\nassert e.pay == 100",
              solution: "class Employee:\n    def __init__(self, first, last, pay):\n        self.first = first\n        self.last = last\n        self.pay = pay\n        self.email = f'{first.lower()}.{last.lower()}@company.com'\n\n    def fullname(self):\n        return f'{self.first} {self.last}'"
            }
          ]
        },
        {
          id: "l0702",
          title: "Class variables",
          videoId: "BJ-VvGyQxho",
          author: "Corey Schafer",
          summary: "Shared state on the class vs per-instance state, and how lookup falls back.",
          notes: ["Mutable class variables are shared by every instance — a classic bug source."],
          exercises: [
            {
              id: "e070201",
              title: "Instance counter",
              prompt: "Write class `Widget` that tracks how many instances exist in class variable `count`.",
              starter: "class Widget:\n    ...\n",
              tests: "Widget.count = 0\na, b = Widget(), Widget()\nassert Widget.count == 2\nWidget()\nassert Widget.count == 3",
              solution: "class Widget:\n    count = 0\n\n    def __init__(self):\n        Widget.count += 1"
            }
          ]
        },
        {
          id: "l0703",
          title: "classmethods and staticmethods",
          videoId: "rq8cL2XMM5M",
          author: "Corey Schafer",
          summary: "Alternative constructors and utility functions that live on a class.",
          notes: ["`@classmethod` receives the class; `@staticmethod` receives nothing special."],
          exercises: [
            {
              id: "e070301",
              title: "Alternative constructor",
              prompt: "Write class `Point` with `x`, `y` and a classmethod `from_string('3,4')` returning `Point(3, 4)`. Add `__eq__` so points compare by value.",
              starter: "class Point:\n    ...\n",
              tests: "p = Point.from_string('3,4')\nassert (p.x, p.y) == (3, 4)\nassert Point(1, 2) == Point(1, 2)",
              solution: "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    @classmethod\n    def from_string(cls, text):\n        x, y = text.split(',')\n        return cls(int(x), int(y))\n\n    def __eq__(self, other):\n        return (self.x, self.y) == (other.x, other.y)"
            }
          ]
        },
        {
          id: "l0704",
          title: "Inheritance",
          videoId: "RSl87lqOXDE",
          author: "Corey Schafer",
          summary: "Subclasses, `super()`, method overriding, `isinstance` vs `type`.",
          notes: ["Prefer composition when the relationship is 'has a', inheritance only for 'is a'."],
          exercises: [
            {
              id: "e070401",
              title: "Shape hierarchy",
              prompt: "Write base class `Shape` with `area()` raising `NotImplementedError`, plus `Rect(w, h)` and `Square(side)` where Square subclasses Rect.",
              starter: "class Shape:\n    ...\n",
              tests: "assert Rect(2, 3).area() == 6\nassert Square(4).area() == 16\nassert isinstance(Square(1), Rect)\ntry:\n    Shape().area()\n    raise AssertionError('base area() should raise')\nexcept NotImplementedError:\n    pass",
              solution: "class Shape:\n    def area(self):\n        raise NotImplementedError\n\nclass Rect(Shape):\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\nclass Square(Rect):\n    def __init__(self, side):\n        super().__init__(side, side)"
            }
          ]
        },
        {
          id: "l0705",
          title: "Dunder / magic methods",
          videoId: "3ohzBxoFHAY",
          author: "Corey Schafer",
          summary: "`__repr__`, `__str__`, `__len__`, `__add__`, operator overloading.",
          notes: ["`__repr__` is for developers, `__str__` for users. Define `__repr__` at minimum."],
          exercises: [
            {
              id: "e070501",
              title: "Money type",
              prompt: "Write class `Money(amount)` supporting `+` between Money objects, `__repr__` as `Money(5)`, and `__eq__` by amount.",
              starter: "class Money:\n    ...\n",
              tests: "m = Money(2) + Money(3)\nassert m == Money(5)\nassert repr(Money(5)) == 'Money(5)'",
              solution: "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __add__(self, other):\n        return Money(self.amount + other.amount)\n\n    def __eq__(self, other):\n        return self.amount == other.amount\n\n    def __repr__(self):\n        return f'Money({self.amount})'"
            }
          ]
        },
        {
          id: "l0706",
          title: "Property decorators",
          videoId: "jCzT9XFZ5bw",
          author: "Corey Schafer",
          summary: "Computed attributes, setters, deleters — getters without ugly `get_x()` calls.",
          notes: ["Start with plain attributes. Add `@property` only when you need logic."],
          exercises: [
            {
              id: "e070601",
              title: "Validated temperature",
              prompt: "Write class `Temp` with a `celsius` property; setting below -273.15 raises `ValueError`. Add read-only `fahrenheit`.",
              starter: "class Temp:\n    ...\n",
              tests: "t = Temp(100)\nassert t.fahrenheit == 212.0\nt.celsius = 0\nassert t.fahrenheit == 32.0\ntry:\n    t.celsius = -300\n    raise AssertionError('should reject below absolute zero')\nexcept ValueError:\n    pass",
              solution: "class Temp:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @property\n    def celsius(self):\n        return self._celsius\n\n    @celsius.setter\n    def celsius(self, value):\n        if value < -273.15:\n            raise ValueError('below absolute zero')\n        self._celsius = value\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9 / 5 + 32"
            }
          ]
        },
        {
          id: "l0707",
          title: "Duck typing and EAFP",
          videoId: "x3v9zMX1s4s",
          author: "Corey Schafer",
          summary: "Pythonic polymorphism: ask forgiveness, not permission.",
          notes: ["If it quacks like a file, it is a file. Type checks are usually a smell."],
          exercises: []
        }
      ]
    },

    {
      id: "m08",
      title: "Advanced Python",
      level: "Advanced",
      blurb: "The features that separate script writers from library authors.",
      lessons: [
        {
          id: "l0801",
          title: "Generators",
          videoId: "bD05uGo_sVI",
          author: "Corey Schafer",
          summary: "`yield`, lazy evaluation, memory savings, infinite sequences.",
          notes: ["A generator computes values on demand — perfect for large or infinite data."],
          exercises: [
            {
              id: "e080101",
              title: "Fibonacci generator",
              prompt: "Write generator `fib()` yielding 0, 1, 1, 2, 3, 5... forever.",
              starter: "def fib():\n    ...\n",
              tests: "import itertools\nassert list(itertools.islice(fib(), 8)) == [0,1,1,2,3,5,8,13]\nimport types\nassert isinstance(fib(), types.GeneratorType), 'must be a generator'",
              solution: "def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b"
            },
            {
              id: "e080102",
              title: "Lazy filter",
              prompt: "Write generator `take_while(pred, iterable)` yielding items until `pred` first returns False.",
              starter: "def take_while(pred, iterable):\n    ...\n",
              tests: "assert list(take_while(lambda x: x < 3, [1,2,3,1])) == [1,2]\nassert list(take_while(lambda x: True, [])) == []",
              solution: "def take_while(pred, iterable):\n    for item in iterable:\n        if not pred(item):\n            return\n        yield item"
            }
          ]
        },
        {
          id: "l0802",
          title: "Decorators",
          videoId: "FsAPt_9Bf3U",
          author: "Corey Schafer",
          summary: "Functions that wrap functions — logging, timing, auth, caching.",
          notes: [
            "Every web framework route (`@app.get(...)`) is a decorator.",
            "Use `functools.wraps` so the wrapped function keeps its name and docstring."
          ],
          exercises: [
            {
              id: "e080201",
              title: "Call logger",
              prompt: "Write decorator `logged` that prints `calling <name>` before running the function and returns its result unchanged. Preserve `__name__` with functools.wraps.",
              starter: "import functools\n\ndef logged(func):\n    ...\n",
              tests: "import io, contextlib\n\n@logged\ndef add(a, b):\n    return a + b\n\n_buf = io.StringIO()\nwith contextlib.redirect_stdout(_buf):\n    assert add(2, 3) == 5\nassert add.__name__ == 'add', 'use functools.wraps'\nassert 'calling add' in _buf.getvalue(), 'expected \"calling add\" to be printed'",
              solution: "import functools\n\ndef logged(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f'calling {func.__name__}')\n        return func(*args, **kwargs)\n    return wrapper"
            },
            {
              id: "e080202",
              title: "Memoize",
              prompt: "Write decorator `memo` caching results by positional args. Add a `calls` counter attribute on the wrapper counting real executions.",
              starter: "import functools\n\ndef memo(func):\n    ...\n",
              tests: "@memo\ndef slow_square(n):\n    return n * n\nassert slow_square(4) == 16\nassert slow_square(4) == 16\nassert slow_square.calls == 1, 'second call should hit the cache'",
              solution: "import functools\n\ndef memo(func):\n    cache = {}\n    @functools.wraps(func)\n    def wrapper(*args):\n        if args not in cache:\n            cache[args] = func(*args)\n            wrapper.calls += 1\n        return cache[args]\n    wrapper.calls = 0\n    return wrapper"
            }
          ]
        },
        {
          id: "l0803",
          title: "Decorators with arguments",
          videoId: "KlBPCzcQNU8",
          author: "Corey Schafer",
          summary: "Three-level nesting: decorator factory -> decorator -> wrapper.",
          notes: ["`@retry(times=3)` calls `retry(3)` first, which returns the actual decorator."],
          exercises: [
            {
              id: "e080301",
              title: "Repeat decorator",
              prompt: "Write `repeat(times)` so the decorated function runs `times` times and the last result is returned.",
              starter: "import functools\n\ndef repeat(times):\n    ...\n",
              tests: "hits = []\n@repeat(3)\ndef ping():\n    hits.append(1)\n    return len(hits)\nassert ping() == 3\nassert len(hits) == 3",
              solution: "import functools\n\ndef repeat(times):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            result = None\n            for _ in range(times):\n                result = func(*args, **kwargs)\n            return result\n        return wrapper\n    return decorator"
            }
          ]
        },
        {
          id: "l0804",
          title: "Type hints, from basics to generics",
          videoId: "RwH2UzC2rIo",
          author: "Corey Schafer",
          summary: "Annotations, Optional, Union, generics, protocols — and what mypy checks.",
          notes: [
            "Type hints are not enforced at runtime; a checker like mypy or pyright enforces them.",
            "FastAPI and Pydantic use hints for real validation — you will need them."
          ],
          exercises: [
            {
              id: "e080401",
              title: "Annotate a function",
              prompt: "Write `def parse_ids(raw: str) -> list[int]` splitting on commas and returning ints. Ignore blank entries.",
              starter: "def parse_ids(raw: str) -> list[int]:\n    ...\n",
              tests: "assert parse_ids('1,2,3') == [1,2,3]\nassert parse_ids('1,,2') == [1,2]\nassert parse_ids('') == []\nassert parse_ids.__annotations__['return'] == list[int], 'add the return annotation'",
              solution: "def parse_ids(raw: str) -> list[int]:\n    return [int(part) for part in raw.split(',') if part.strip()]"
            }
          ]
        },
        {
          id: "l0805",
          title: "Type hinting vs validation",
          videoId: "fM4O9bModsE",
          author: "Corey Schafer",
          summary: "Where hints stop and runtime validation (Pydantic) starts.",
          notes: ["Backend rule: validate everything crossing the network boundary at runtime."],
          exercises: []
        },
        {
          id: "l0806",
          title: "namedtuple and lightweight records",
          videoId: "GfxJYp9_nJA",
          author: "Corey Schafer",
          summary: "Immutable records with named fields, and where dataclasses fit.",
          notes: ["For mutable records prefer `@dataclass`; for immutable ones `NamedTuple` or `frozen=True`."],
          exercises: [
            {
              id: "e080601",
              title: "Dataclass record",
              prompt: "Use `dataclasses` to define `User(id: int, name: str, active: bool = True)`. Equality must compare by value.",
              starter: "from dataclasses import dataclass\n\n@dataclass\nclass User:\n    ...\n",
              tests: "u = User(1, 'ada')\nassert u.active is True\nassert User(1, 'ada') == User(1, 'ada')\nassert u.name == 'ada'",
              solution: "from dataclasses import dataclass\n\n@dataclass\nclass User:\n    id: int\n    name: str\n    active: bool = True"
            }
          ]
        },
        {
          id: "l0807",
          title: "Threading",
          videoId: "IEEhzQoKtQU",
          author: "Corey Schafer",
          summary: "Concurrent I/O with threads, ThreadPoolExecutor, and the GIL.",
          notes: ["Threads help with I/O waiting, not CPU-bound maths — that is the GIL."],
          exercises: []
        },
        {
          id: "l0808",
          title: "Multiprocessing",
          videoId: "fKl2JW_qrso",
          author: "Corey Schafer",
          summary: "True parallelism across CPU cores with processes and pools.",
          notes: ["Processes have separate memory — data must be pickled to cross the boundary."],
          exercises: []
        },
        {
          id: "l0809",
          title: "asyncio",
          videoId: "Qb9s3UiMSTA",
          author: "Tech With Tim",
          summary: "async/await, the event loop, tasks and gather — the model FastAPI is built on.",
          notes: [
            "`await` yields control back to the loop while waiting for I/O.",
            "One blocking call inside async code stalls the whole loop."
          ],
          exercises: [
            {
              id: "e080901",
              title: "Gather coroutines",
              prompt: "Write async `fetch(n)` returning `n * 2` after `await asyncio.sleep(0)`, and async `main()` that gathers `fetch` over 0..4 and returns the list. (In a real script you would call `asyncio.run(main())`; this page already runs inside an event loop, so the checker awaits `main()` for you.)",
              starter: "import asyncio\n\nasync def fetch(n):\n    ...\n\nasync def main():\n    ...\n",
              tests: "result = await main()\nassert result == [0, 2, 4, 6, 8]\nassert await fetch(7) == 14",
              solution: "import asyncio\n\nasync def fetch(n):\n    await asyncio.sleep(0)\n    return n * 2\n\nasync def main():\n    return await asyncio.gather(*(fetch(i) for i in range(5)))"
            }
          ]
        },
        {
          id: "l0810",
          title: "Intermediate Python (full course)",
          videoId: "HGOBQPFzWKo",
          author: "freeCodeCamp.org",
          summary: "Consolidation course: collections, itertools, lambdas, logging, JSON, threading, shallow vs deep copy.",
          notes: ["Good gap-filler before you move to frameworks."],
          exercises: []
        }
      ]
    },

    {
      id: "m09",
      title: "Testing, Tooling and Git",
      level: "Advanced",
      blurb: "Professional habits: tests, environments, version control, containers.",
      lessons: [
        {
          id: "l0901",
          title: "unittest",
          videoId: "6tNS--WetLI",
          author: "Corey Schafer",
          summary: "TestCase, assertions, setUp/tearDown, mocking.",
          notes: ["Test behaviour, not implementation. A test that mirrors the code proves nothing."],
          exercises: [
            {
              id: "e090101",
              title: "Write and run tests",
              prompt: "Implement `divide(a, b)` raising `ZeroDivisionError` on b==0, then write a `unittest.TestCase` named `TestDivide` with two tests and run it in-process.",
              starter: "import unittest\n\ndef divide(a, b):\n    ...\n\nclass TestDivide(unittest.TestCase):\n    ...\n\n_res = unittest.TextTestRunner(verbosity=0).run(\n    unittest.TestLoader().loadTestsFromTestCase(TestDivide))\n",
              tests: "assert divide(6, 3) == 2\nassert _res.testsRun >= 2, 'write at least two tests'\nassert _res.wasSuccessful(), 'your tests must pass'",
              solution: "import unittest\n\ndef divide(a, b):\n    if b == 0:\n        raise ZeroDivisionError('b must not be zero')\n    return a / b\n\nclass TestDivide(unittest.TestCase):\n    def test_ok(self):\n        self.assertEqual(divide(6, 3), 2)\n\n    def test_zero(self):\n        with self.assertRaises(ZeroDivisionError):\n            divide(1, 0)\n\n_res = unittest.TextTestRunner(verbosity=0).run(\n    unittest.TestLoader().loadTestsFromTestCase(TestDivide))"
            }
          ]
        },
        {
          id: "l0902",
          title: "pytest",
          videoId: "cHYq1MRoyI0",
          author: "freeCodeCamp.org",
          summary: "Plain assert statements, fixtures, parametrize, coverage.",
          notes: ["pytest is the de-facto standard in modern Python backends."],
          exercises: []
        },
        {
          id: "l0903",
          title: "Git and GitHub",
          videoId: "RGOj5yH7evk",
          author: "freeCodeCamp.org",
          summary: "Commits, branches, merges, remotes, pull requests.",
          notes: ["Commit small and often. A commit should have one reason to exist."],
          exercises: []
        },
        {
          id: "l0904",
          title: "Poetry for dependency management",
          videoId: "Ji2XDxmXSOM",
          author: "ArjanCodes",
          summary: "pyproject.toml, lock files, reproducible installs, publishing.",
          notes: ["A lock file is what makes 'works on my machine' stop being a problem."],
          exercises: []
        },
        {
          id: "l0905",
          title: "uv: fast modern tooling",
          videoId: "zgSQr0d5EVg",
          author: "Matt Palmer",
          summary: "One tool for virtual environments, installs and project management.",
          notes: ["Optional but increasingly common in new backend projects."],
          exercises: []
        },
        {
          id: "l0906",
          title: "Docker",
          videoId: "fqMOX6JJhGo",
          author: "freeCodeCamp.org",
          summary: "Images, containers, Dockerfiles, compose — how your app ships to production.",
          notes: ["Your Dockerfile should install requirements before copying source, so layer caching works."],
          exercises: []
        }
      ]
    },

    {
      id: "m10",
      title: "Databases and SQL",
      level: "Advanced",
      blurb: "Every backend is a database with an HTTP interface. Learn the database first.",
      lessons: [
        {
          id: "l1001",
          title: "SQL fundamentals",
          videoId: "HXV3zeQKqGY",
          author: "freeCodeCamp.org",
          summary: "Tables, keys, SELECT, JOIN, GROUP BY, constraints, normalisation.",
          notes: ["Learn JOINs properly — most backend bugs are query bugs."],
          exercises: [
            {
              id: "e100101",
              title: "SQLite from Python",
              prompt: "Using the stdlib `sqlite3`, write `top_scorer()` that creates an in-memory table `players(name, score)`, inserts ('a',3),('b',9),('c',5) and returns the name with the highest score.",
              starter: "import sqlite3\n\ndef top_scorer():\n    ...\n",
              tests: "assert top_scorer() == 'b'",
              solution: "import sqlite3\n\ndef top_scorer():\n    conn = sqlite3.connect(':memory:')\n    cur = conn.cursor()\n    cur.execute('CREATE TABLE players (name TEXT, score INTEGER)')\n    cur.executemany('INSERT INTO players VALUES (?, ?)', [('a',3),('b',9),('c',5)])\n    cur.execute('SELECT name FROM players ORDER BY score DESC LIMIT 1')\n    return cur.fetchone()[0]"
            },
            {
              id: "e100102",
              title: "Parameterised queries",
              prompt: "Write `find(conn, name)` that safely queries `players` by name using a parameter placeholder. Never use string formatting in SQL.",
              starter: "import sqlite3\n\ndef setup():\n    conn = sqlite3.connect(':memory:')\n    conn.execute('CREATE TABLE players (name TEXT, score INTEGER)')\n    conn.executemany('INSERT INTO players VALUES (?, ?)', [('a',3),('b',9)])\n    return conn\n\ndef find(conn, name):\n    ...\n",
              tests: "c = setup()\nassert find(c, 'b') == 9\nassert find(c, \"x'; DROP TABLE players; --\") is None\nassert c.execute('SELECT count(*) FROM players').fetchone()[0] == 2",
              solution: "import sqlite3\n\ndef setup():\n    conn = sqlite3.connect(':memory:')\n    conn.execute('CREATE TABLE players (name TEXT, score INTEGER)')\n    conn.executemany('INSERT INTO players VALUES (?, ?)', [('a',3),('b',9)])\n    return conn\n\ndef find(conn, name):\n    row = conn.execute('SELECT score FROM players WHERE name = ?', (name,)).fetchone()\n    return row[0] if row else None"
            }
          ]
        },
        {
          id: "l1002",
          title: "PostgreSQL",
          videoId: "qw--VYLpxG4",
          author: "freeCodeCamp.org",
          summary: "The production database most Python backends use: psql, types, indexes.",
          notes: ["SQLite for learning and tests, Postgres for production."],
          exercises: []
        },
        {
          id: "l1003",
          title: "SQLAlchemy ORM",
          videoId: "529LYDgRTgQ",
          author: "NeuralNine",
          summary: "Mapping classes to tables, sessions, relationships, queries.",
          notes: ["An ORM saves typing, not understanding. Know the SQL it emits."],
          exercises: []
        }
      ]
    },

    {
      id: "m11",
      title: "Backend with Flask",
      level: "Backend",
      blurb: "Build and deploy a complete, database-backed web application.",
      lessons: [
        { id: "l1101", title: "Flask 1: Getting started", videoId: "MwZwr5Tvyxo", author: "Corey Schafer", summary: "Routes, the dev server, debug mode.", notes: ["A route is a URL pattern bound to a function by a decorator."], exercises: [
          { id: "e110101", title: "Route table (no server needed)", prompt: "Model routing: write `resolve(routes, path)` where routes is a dict of path -> handler name; return the handler or `'404'`.", starter: "def resolve(routes, path):\n    ...\n", tests: "r = {'/': 'home', '/about': 'about'}\nassert resolve(r, '/') == 'home'\nassert resolve(r, '/nope') == '404'", solution: "def resolve(routes, path):\n    return routes.get(path, '404')" }
        ] },
        { id: "l1102", title: "Flask 2: Templates", videoId: "QnDWIZuWYW0", author: "Corey Schafer", summary: "Jinja2, template inheritance, passing context.", notes: ["Always escape user content — Jinja does it by default; do not disable it."], exercises: [] },
        { id: "l1103", title: "Flask 3: Forms and user input", videoId: "UIJKdCIEXUQ", author: "Corey Schafer", summary: "WTForms, validation, flash messages, POST/redirect/GET.", notes: ["Validate on the server. Client-side validation is a UX feature, not security."], exercises: [
          { id: "e110301", title: "Validate a signup payload", prompt: "Write `validate(form)` returning a list of error strings: missing/short username (<3), invalid email (no '@'), password shorter than 8. Empty list when valid.", starter: "def validate(form):\n    ...\n", tests: "assert validate({'username':'ada','email':'a@b.c','password':'longenough'}) == []\nerrs = validate({'username':'a','email':'nope','password':'x'})\nassert len(errs) == 3", solution: "def validate(form):\n    errors = []\n    if len(form.get('username', '')) < 3:\n        errors.append('username too short')\n    if '@' not in form.get('email', ''):\n        errors.append('invalid email')\n    if len(form.get('password', '')) < 8:\n        errors.append('password too short')\n    return errors" }
        ] },
        { id: "l1104", title: "Flask 4: Database with SQLAlchemy", videoId: "cYWiDiIUxQc", author: "Corey Schafer", summary: "Models, relationships, migrations, querying.", notes: ["Define models before writing views — the schema drives everything."], exercises: [] },
        { id: "l1105", title: "Flask 5: Package structure", videoId: "44PvX0Yv368", author: "Corey Schafer", summary: "Splitting a single file into a real package.", notes: ["One-file apps stop scaling around the third feature."], exercises: [] },
        { id: "l1106", title: "Flask 6: User authentication", videoId: "CSHx6eCkmv0", author: "Corey Schafer", summary: "Password hashing, login sessions, protected routes.", notes: ["Never store plaintext passwords. Use bcrypt/argon2 via a maintained library."], exercises: [
          { id: "e110601", title: "Hash and verify", prompt: "Using `hashlib` and `secrets`, write `hash_password(pw)` returning `salt$hex_digest` (sha256 of salt+pw) and `verify(pw, stored)` returning a bool.", starter: "import hashlib, secrets\n\ndef hash_password(pw):\n    ...\n\ndef verify(pw, stored):\n    ...\n", tests: "h = hash_password('hunter22')\nassert '$' in h\nassert verify('hunter22', h) is True\nassert verify('wrong', h) is False\nassert hash_password('a') != hash_password('a'), 'salt must be random'", solution: "import hashlib, secrets\n\ndef hash_password(pw):\n    salt = secrets.token_hex(16)\n    digest = hashlib.sha256((salt + pw).encode()).hexdigest()\n    return f'{salt}${digest}'\n\ndef verify(pw, stored):\n    salt, digest = stored.split('$')\n    return secrets.compare_digest(\n        hashlib.sha256((salt + pw).encode()).hexdigest(), digest)" }
        ] },
        { id: "l1107", title: "Flask 7: Accounts and uploads", videoId: "803Ei2Sq-Zs", author: "Corey Schafer", summary: "Profile pages and image uploads with resizing.", notes: ["Validate file types and size limits on upload."], exercises: [] },
        { id: "l1108", title: "Flask 8: CRUD posts", videoId: "u0oDDZrDz9U", author: "Corey Schafer", summary: "Create, read, update, delete with permission checks.", notes: ["Authorisation is per-object, not just per-route."], exercises: [] },
        { id: "l1109", title: "Flask 9: Pagination", videoId: "PSWf2TjTGNY", author: "Corey Schafer", summary: "Serving large result sets in pages.", notes: ["Never return an unbounded list from an endpoint."], exercises: [
          { id: "e110901", title: "Paginate", prompt: "Write `paginate(items, page, per_page)` (1-indexed page) returning a dict with `items`, `page`, `pages`, `has_next`.", starter: "def paginate(items, page, per_page):\n    ...\n", tests: "r = paginate(list(range(10)), 2, 4)\nassert r['items'] == [4,5,6,7]\nassert r['pages'] == 3\nassert r['has_next'] is True\nassert paginate([], 1, 5)['pages'] == 0", solution: "def paginate(items, page, per_page):\n    start = (page - 1) * per_page\n    chunk = items[start:start + per_page]\n    pages = -(-len(items) // per_page)\n    return {'items': chunk, 'page': page, 'pages': pages, 'has_next': page < pages}" }
        ] },
        { id: "l1110", title: "Flask 10: Email and password reset", videoId: "vutyTx7IaAI", author: "Corey Schafer", summary: "Token-based reset flows and transactional email.", notes: ["Reset tokens must expire and be single-use."], exercises: [] },
        { id: "l1111", title: "Flask 11: Blueprints and config", videoId: "Wfx4YBzg16s", author: "Corey Schafer", summary: "Modular apps and environment-driven configuration.", notes: ["Secrets come from the environment, never from source control."], exercises: [] },
        { id: "l1112", title: "Flask 12: Custom error pages", videoId: "uVNfQDohYNI", author: "Corey Schafer", summary: "Handling 403/404/500 gracefully.", notes: ["Never leak stack traces to users in production."], exercises: [] },
        { id: "l1113", title: "Deploy Flask to a Linux server", videoId: "goToXTC96Co", author: "Corey Schafer", summary: "Gunicorn, nginx, supervisor, a real VPS.", notes: ["The dev server is not a production server. Ever."], exercises: [] },
        { id: "l1114", title: "HTTPS with Let's Encrypt", videoId: "Gdys9qPjuKs", author: "Corey Schafer", summary: "Free TLS certificates and auto-renewal.", notes: ["No TLS means passwords travel in plaintext."], exercises: [] }
      ]
    },

    {
      id: "m12",
      title: "Backend with Django",
      level: "Backend",
      blurb: "Batteries-included framework: ORM, admin, auth and deployment.",
      lessons: [
        { id: "l1201", title: "Django 1: Getting started", videoId: "UmljXZIypDc", author: "Corey Schafer", summary: "Projects vs apps, manage.py, the dev server.", notes: ["A Django project holds many apps; each app is one focused feature."], exercises: [] },
        { id: "l1202", title: "Django 2: Applications and routes", videoId: "a48xeeo5Vnk", author: "Corey Schafer", summary: "URLconf, views, HttpResponse.", notes: ["URLs map to views; views return responses. That is the whole request cycle."], exercises: [] },
        { id: "l1203", title: "Django 3: Templates", videoId: "qDwdMDQ8oX4", author: "Corey Schafer", summary: "Template language, inheritance, static files.", notes: ["Keep logic out of templates."], exercises: [] },
        { id: "l1204", title: "Django 4: Admin site", videoId: "1PkNiYlkkjo", author: "Corey Schafer", summary: "The free CRUD backoffice most teams ship with.", notes: ["Restrict admin access; it is full database power."], exercises: [] },
        { id: "l1205", title: "Django 5: Models and migrations", videoId: "aHC3uTkT9r8", author: "Corey Schafer", summary: "ORM models, fields, makemigrations/migrate, the query API.", notes: ["Migrations are code — review them before applying to production."], exercises: [
          { id: "e120501", title: "Model the query API", prompt: "Write `filter_by(records, **criteria)` returning records matching every key-value pair — a mini `objects.filter()`.", starter: "def filter_by(records, **criteria):\n    ...\n", tests: "rows = [{'a':1,'b':2},{'a':1,'b':3}]\nassert filter_by(rows, a=1) == rows\nassert filter_by(rows, a=1, b=3) == [{'a':1,'b':3}]\nassert filter_by(rows, a=9) == []", solution: "def filter_by(records, **criteria):\n    return [r for r in records if all(r.get(k) == v for k, v in criteria.items())]" }
        ] },
        { id: "l1206", title: "Django 6: User registration", videoId: "q4jPR-M0TAQ", author: "Corey Schafer", summary: "Built-in auth forms and user creation.", notes: ["Django's auth system is well audited — do not roll your own."], exercises: [] },
        { id: "l1207", title: "Django 7: Login and logout", videoId: "3aVqWaLjqS4", author: "Corey Schafer", summary: "Sessions, login_required, redirects.", notes: ["`@login_required` protects a view; check object ownership separately."], exercises: [] },
        { id: "l1208", title: "Django 8: Profiles and images", videoId: "FdVuKt_iuSI", author: "Corey Schafer", summary: "One-to-one profile models and media files.", notes: ["Media files do not belong in your repo."], exercises: [] },
        { id: "l1209", title: "Django 9: Update profile", videoId: "CQ90L5jfldw", author: "Corey Schafer", summary: "ModelForms bound to instances.", notes: ["ModelForm derives validation from your model definition."], exercises: [] },
        { id: "l1210", title: "Django 10: CRUD with class-based views", videoId: "-s7e_Fy6NRU", author: "Corey Schafer", summary: "ListView, DetailView, CreateView, UpdateView, DeleteView.", notes: ["CBVs remove boilerplate once you know what they generate."], exercises: [] },
        { id: "l1211", title: "Django 11: Pagination", videoId: "acOktTcTVEQ", author: "Corey Schafer", summary: "Paginator and paginated list views.", notes: ["Paginate at the database level, not in Python."], exercises: [] },
        { id: "l1212", title: "Django 12: Email and password reset", videoId: "-tyBEsHSv7w", author: "Corey Schafer", summary: "Built-in reset views and email backends.", notes: ["Use a console email backend during development."], exercises: [] },
        { id: "l1213", title: "Django 13: File uploads to S3", videoId: "kt3ZtW9MXhw", author: "Corey Schafer", summary: "Offloading media storage to object storage.", notes: ["Local disk does not survive redeploys on most hosts."], exercises: [] },
        { id: "l1214", title: "Deploy Django to a Linux server", videoId: "Sa_kQheCnds", author: "Corey Schafer", summary: "Gunicorn + nginx on a VPS, static files, environment config.", notes: ["`DEBUG = False` and a real `ALLOWED_HOSTS` before you go live."], exercises: [] },
        { id: "l1215", title: "Deploy Django with Heroku", videoId: "6DI_7Zja8Zc", author: "Corey Schafer", summary: "Platform-as-a-service deployment path.", notes: ["Same concepts apply to Render, Railway and Fly.io."], exercises: [] }
      ]
    },

    {
      id: "m13",
      title: "APIs with FastAPI",
      level: "Backend",
      blurb: "Build the JSON APIs that modern frontends and mobile apps consume.",
      lessons: [
        {
          id: "l1301",
          title: "Python API development (full course)",
          videoId: "0sOvCWFmrtA",
          author: "freeCodeCamp.org",
          summary: "FastAPI, Pydantic, Postgres, SQLAlchemy, JWT auth, testing, Docker and CI/CD end to end.",
          notes: [
            "The single most valuable video in this course for backend work.",
            "Follow along building it — do not just watch."
          ],
          exercises: [
            {
              id: "e130101",
              title: "Status code routing",
              prompt: "Write `status_for(method, found)`: GET+found -> 200, GET+not found -> 404, POST -> 201, DELETE+found -> 204, anything else -> 405.",
              starter: "def status_for(method, found):\n    ...\n",
              tests: "assert status_for('GET', True) == 200\nassert status_for('GET', False) == 404\nassert status_for('POST', False) == 201\nassert status_for('DELETE', True) == 204\nassert status_for('PATCH', True) == 405",
              solution: "def status_for(method, found):\n    if method == 'GET':\n        return 200 if found else 404\n    if method == 'POST':\n        return 201\n    if method == 'DELETE':\n        return 204 if found else 404\n    return 405"
            },
            {
              id: "e130102",
              title: "Validate a request body",
              prompt: "Write `validate_post(body)` returning `(ok, errors)`. Required: `title` (non-empty str), `content` (str). Optional `published` must be a bool if present.",
              starter: "def validate_post(body):\n    ...\n",
              tests: "assert validate_post({'title':'t','content':'c'}) == (True, [])\nok, errs = validate_post({'title':'','content':'c'})\nassert ok is False and len(errs) == 1\nok, errs = validate_post({'title':'t','content':'c','published':'yes'})\nassert ok is False",
              solution: "def validate_post(body):\n    errors = []\n    title = body.get('title')\n    if not isinstance(title, str) or not title:\n        errors.append('title required')\n    if not isinstance(body.get('content'), str):\n        errors.append('content required')\n    if 'published' in body and not isinstance(body['published'], bool):\n        errors.append('published must be bool')\n    return (not errors, errors)"
            },
            {
              id: "e130103",
              title: "JSON serialisation",
              prompt: "Write `to_json(records)` returning a compact JSON string of a list of dicts, keys sorted, using the `json` module.",
              starter: "import json\n\ndef to_json(records):\n    ...\n",
              tests: "assert to_json([{'b':1,'a':2}]) == '[{\"a\":2,\"b\":1}]'\nassert to_json([]) == '[]'",
              solution: "import json\n\ndef to_json(records):\n    return json.dumps(records, sort_keys=True, separators=(',', ':'))"
            }
          ]
        },
        {
          id: "l1302",
          title: "Background jobs with Celery",
          videoId: "VRHVEporra0",
          author: "Pretty Printed",
          summary: "Offloading slow work (email, image processing) to worker processes via a broker.",
          notes: ["If a request takes longer than a second, it probably belongs in a queue."],
          exercises: []
        }
      ]
    },

    {
      id: "m14",
      title: "Build and Ship",
      level: "Capstone",
      blurb: "Turn knowledge into a portfolio.",
      lessons: [
        {
          id: "l1401",
          title: "12 beginner Python projects",
          videoId: "8ext9G7xspg",
          author: "freeCodeCamp.org",
          summary: "Small complete programs to cement the fundamentals.",
          notes: ["Build them without the video first, then compare."],
          exercises: []
        },
        {
          id: "l1402",
          title: "Capstone brief",
          videoId: "0sOvCWFmrtA",
          author: "freeCodeCamp.org",
          summary: "Ship one real backend: auth, CRUD, database, tests, Docker, deployed URL.",
          notes: [
            "Requirements: user registration + login, one main resource with full CRUD, ownership checks, pagination, at least 10 tests, a Dockerfile, and a live deployment.",
            "Write a README explaining the schema and the endpoints."
          ],
          exercises: [
            {
              id: "e140201",
              title: "Design your schema",
              prompt: "Model your capstone's core resource as a dataclass and write `to_dict()`. This becomes your API response shape.",
              starter: "from dataclasses import dataclass, asdict\n\n@dataclass\nclass Resource:\n    id: int\n    owner_id: int\n    title: str\n\n    def to_dict(self):\n        ...\n",
              tests: "r = Resource(1, 2, 'first')\nd = r.to_dict()\nassert d == {'id': 1, 'owner_id': 2, 'title': 'first'}",
              solution: "from dataclasses import dataclass, asdict\n\n@dataclass\nclass Resource:\n    id: int\n    owner_id: int\n    title: str\n\n    def to_dict(self):\n        return asdict(self)"
            }
          ]
        }
      ]
    }
  ],

  playlists: [
    { title: "Corey Schafer — Python Tutorials", id: "PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU", note: "The backbone reference playlist for this course." },
    { title: "Corey Schafer — Flask full-featured app", id: "PL-osiE80TeTs4UjLw5MM6OjgkjFeUxCYH", note: "Complete Flask build, start to deployment." },
    { title: "Corey Schafer — Django full-featured app", id: "PL-osiE80TeTtoQCKZ03TU5fNfx2UY6U4p", note: "Complete Django build, start to deployment." }
  ]
};

/* Flat lesson index built once, used by the router. */
const LESSON_INDEX = (() => {
  const flat = [];
  CURRICULUM.tracks.forEach((track) => {
    track.lessons.forEach((lesson) => {
      flat.push({ ...lesson, trackId: track.id, trackTitle: track.title, level: track.level });
    });
  });
  return flat;
})();

const TOTAL_EXERCISES = LESSON_INDEX.reduce((n, l) => n + l.exercises.length, 0);
