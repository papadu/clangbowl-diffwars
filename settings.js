// ClangBowl: Diffwars -- All 25 clang-format settings with fighter names and code samples
// Each code sample is pre-formatted to match what clang-format would produce for that option.
// Ordered: 2-option rounds first, then 3-option, then 4-option (BreakBeforeBraces finale)

const SETTINGS = [
  // ============================================================
  // 2 FIGHTERS -- The Duels
  // ============================================================

  {
    id: "UseTab",
    name: "Use Tab",
    battleCry: "TABS. VS. SPACES. You knew this was coming.",
    options: [
      {
        value: "Never",
        label: "The Spacer",
        code:
`void process(int count) {
    for (int i = 0; i < count; i++) {
        if (isValid(i)) {
            handle(i);
        }
    }
}`
      },
      {
        value: "Always",
        label: "The Tabulator",
        code:
`void process(int count) {
\tfor (int i = 0; i < count; i++) {
\t\tif (isValid(i)) {
\t\t\thandle(i);
\t\t}
\t}
}`
      }
    ]
  },

  {
    id: "ReferenceAlignment",
    name: "Reference Alignment",
    battleCry: "The reference must bind somewhere. Left or right. No middle ground.",
    options: [
      {
        value: "Left",
        label: "The Type Binder",
        code:
`void transform(const std::vector<int>& input,
               std::vector<int>& output,
               const Config& config) {
    const auto& first = input.front();
    auto& last = output.back();
}`
      },
      {
        value: "Right",
        label: "The Name Binder",
        code:
`void transform(const std::vector<int> &input,
               std::vector<int> &output,
               const Config &config) {
    const auto &first = input.front();
    auto &last = output.back();
}`
      }
    ]
  },

  {
    id: "AllowShortIfStatementsOnASingleLine",
    name: "Short If Statements",
    battleCry: "To brace or not to brace a tiny if. That is the question.",
    options: [
      {
        value: "Never",
        label: "The Bracekeeper",
        code:
`void validate(int x) {
    if (x < 0)
        return;
    if (x > MAX)
        x = MAX;
    if (x == 0)
        x = DEFAULT;
}`
      },
      {
        value: "WithoutElse",
        label: "The One-Liner",
        code:
`void validate(int x) {
    if (x < 0) return;
    if (x > MAX) x = MAX;
    if (x == 0) x = DEFAULT;
}`
      }
    ]
  },

  {
    id: "AllowShortLoopsOnASingleLine",
    name: "Short Loops on Single Line",
    battleCry: "A single-statement loop. Does it deserve its own line?",
    options: [
      {
        value: "true",
        label: "The Tightener",
        code:
`void drain(Queue& q) {
    while (!q.empty()) q.pop();
    for (auto& x : pending) x.cancel();
    while (retry-- > 0) attempt();
}`
      },
      {
        value: "false",
        label: "The Spacious",
        code:
`void drain(Queue& q) {
    while (!q.empty())
        q.pop();
    for (auto& x : pending)
        x.cancel();
    while (retry-- > 0)
        attempt();
}`
      }
    ]
  },

  {
    id: "AlignTrailingComments",
    name: "Align Trailing Comments",
    battleCry: "Do your comments march in formation? Or roam free?",
    options: [
      {
        value: "true",
        label: "The Colonel",
        code:
`int width = 800;        // window width in pixels
int height = 600;       // window height in pixels
bool fullscreen = true; // enable fullscreen mode
int fps = 60;           // target frame rate`
      },
      {
        value: "false",
        label: "The Freelancer",
        code:
`int width = 800; // window width in pixels
int height = 600; // window height in pixels
bool fullscreen = true; // enable fullscreen mode
int fps = 60; // target frame rate`
      }
    ]
  },

  {
    id: "AlignConsecutiveAssignments",
    name: "Align Consecutive Assignments",
    battleCry: "Should your equals signs stand in a perfect column? ORDER or CHAOS.",
    options: [
      {
        value: "None",
        label: "The Natural",
        code:
`int x = 0;
float velocity = 3.14f;
bool active = true;
std::string name = "player";
auto& ref = getEngine();`
      },
      {
        value: "Consecutive",
        label: "The Aligner",
        code:
`int x              = 0;
float velocity     = 3.14f;
bool active        = true;
std::string name   = "player";
auto& ref          = getEngine();`
      }
    ]
  },

  {
    id: "AlignConsecutiveDeclarations",
    name: "Align Consecutive Declarations",
    battleCry: "Types and names. Aligned like soldiers, or packed like sardines?",
    options: [
      {
        value: "None",
        label: "The Packed",
        code:
`int count;
float ratio;
std::string label;
bool enabled;
std::vector<int> data;`
      },
      {
        value: "Consecutive",
        label: "The Columnar",
        code:
`int              count;
float            ratio;
std::string      label;
bool             enabled;
std::vector<int> data;`
      }
    ]
  },

  {
    id: "BinPackArguments",
    name: "Bin Pack Arguments",
    battleCry: "When arguments overflow, do they pack tight or line up single file?",
    options: [
      {
        value: "true",
        label: "The Packer",
        code:
`auto result = createWidget(name, width, height,
                            color, opacity, zIndex,
                            visible, draggable);`
      },
      {
        value: "false",
        label: "The Liner",
        code:
`auto result = createWidget(
    name,
    width,
    height,
    color,
    opacity,
    zIndex,
    visible,
    draggable);`
      }
    ]
  },

  {
    id: "BinPackParameters",
    name: "Bin Pack Parameters",
    battleCry: "Function signatures: crammed or ceremonial? You decide.",
    options: [
      {
        value: "true",
        label: "The Efficient",
        code:
`void renderFrame(int width, int height,
                 float scale, bool antialias,
                 const Shader& shader,
                 RenderTarget& target) {`
      },
      {
        value: "false",
        label: "The Vertical",
        code:
`void renderFrame(
    int width,
    int height,
    float scale,
    bool antialias,
    const Shader& shader,
    RenderTarget& target) {`
      }
    ]
  },

  {
    id: "AlignOperands",
    name: "Align Operands",
    battleCry: "Multi-line expressions. Do the operators line up or let go?",
    options: [
      {
        value: "DontAlign",
        label: "The Freeform",
        code:
`bool isVisible =
    position.x >= viewport.left &&
    position.x <= viewport.right &&
    position.y >= viewport.top &&
    position.y <= viewport.bottom;`
      },
      {
        value: "Align",
        label: "The Lockstep",
        code:
`bool isVisible =
    position.x >= viewport.left &&
    position.x <= viewport.right &&
    position.y >= viewport.top &&
    position.y <= viewport.bottom;`
      }
    ]
  },

  {
    id: "BreakBeforeTernaryOperators",
    name: "Break Before Ternary Operators",
    battleCry: "The ternary splits. Does the question mark lead or follow?",
    options: [
      {
        value: "true",
        label: "The Leader",
        code:
`auto result = isReady()
                  ? computeResult(data)
                  : getDefault();

auto color = score > 90
                 ? Color::Gold
                 : score > 50
                       ? Color::Silver
                       : Color::Bronze;`
      },
      {
        value: "false",
        label: "The Trailer",
        code:
`auto result = isReady() ?
                  computeResult(data) :
                  getDefault();

auto color = score > 90 ?
                 Color::Gold :
                 score > 50 ?
                     Color::Silver :
                     Color::Bronze;`
      }
    ]
  },

  {
    id: "SortIncludes",
    name: "Sort Includes",
    battleCry: "Your includes. Alphabetical discipline or hand-curated order?",
    options: [
      {
        value: "Never",
        label: "The Curator",
        code:
`#include "player.h"
#include "engine.h"
#include "world.h"
#include <memory>
#include <vector>
#include <string>
#include <iostream>
#include <algorithm>`
      },
      {
        value: "CaseSensitive",
        label: "The Sorter",
        code:
`#include <algorithm>
#include <iostream>
#include <memory>
#include <string>
#include <vector>
#include "engine.h"
#include "player.h"
#include "world.h"`
      }
    ]
  },

  {
    id: "SpacesInParentheses",
    name: "Spaces In Parentheses",
    battleCry: "Parentheses: cozy or roomy? The spaces within decide.",
    options: [
      {
        value: "false",
        label: "The Snug",
        code:
`void update(int delta) {
    if (delta > 0) {
        move(player, delta);
        checkCollision(world, player);
    }
    render(screen);
}`
      },
      {
        value: "true",
        label: "The Airy",
        code:
`void update( int delta ) {
    if ( delta > 0 ) {
        move( player, delta );
        checkCollision( world, player );
    }
    render( screen );
}`
      }
    ]
  },

  {
    id: "AllowShortBlocksOnASingleLine",
    name: "Short Blocks on Single Line",
    battleCry: "An empty block. One line or two? Every byte matters.",
    options: [
      {
        value: "Never",
        label: "The Expander",
        code:
`void init() {
}

while (loading()) {
}

if (cached) {
} else {
    compute();
}`
      },
      {
        value: "Always",
        label: "The Collapser",
        code:
`void init() {}

while (loading()) {}

if (cached) {} else {
    compute();
}`
      }
    ]
  },

  {
    id: "SpaceAfterCStyleCast",
    name: "Space After C-Style Cast",
    battleCry: "The C cast: a relic of power. Does a space follow the closing paren?",
    options: [
      {
        value: "false",
        label: "The Caster",
        code:
`void* buffer = (void*)rawPtr;
int count = (int)floatValue;
char ch = (char)code;
auto fn = (CallbackFn)lookup(name);`
      },
      {
        value: "true",
        label: "The Spacer",
        code:
`void* buffer = (void*) rawPtr;
int count = (int) floatValue;
char ch = (char) code;
auto fn = (CallbackFn) lookup(name);`
      }
    ]
  },

  // ============================================================
  // 3 FIGHTERS -- The Showdowns
  // ============================================================

  {
    id: "IndentWidth",
    name: "Indent Width",
    battleCry: "How deep do you indent? Choose wisely. There is no going back.",
    options: [
      {
        value: "2",
        label: "The Minimalist",
        code:
`class Logger {
  void log(const std::string& msg) {
    if (!msg.empty()) {
      std::cout << msg << std::endl;
    }
  }
};`
      },
      {
        value: "4",
        label: "The Classic",
        code:
`class Logger {
    void log(const std::string& msg) {
        if (!msg.empty()) {
            std::cout << msg << std::endl;
        }
    }
};`
      },
      {
        value: "8",
        label: "The Kernel Warrior",
        code:
`class Logger {
        void log(const std::string& msg) {
                if (!msg.empty()) {
                        std::cout << msg << std::endl;
                }
        }
};`
      }
    ]
  },

  {
    id: "ColumnLimit",
    name: "Column Limit",
    battleCry: "How wide is your battlefield? Every character counts.",
    options: [
      {
        value: "80",
        label: "The Traditionalist",
        code:
`auto result = database.query(
    tableName, primaryKey, columnList,
    filterExpression, sortOrder,
    pageSize, offsetValue);`
      },
      {
        value: "100",
        label: "The Modernist",
        code:
`auto result = database.query(tableName, primaryKey, columnList,
                              filterExpression, sortOrder,
                              pageSize, offsetValue);`
      },
      {
        value: "120",
        label: "The Ultrawide",
        code:
`auto result = database.query(tableName, primaryKey, columnList, filterExpression, sortOrder,
                              pageSize, offsetValue);`
      }
    ]
  },

  {
    id: "PointerAlignment",
    name: "Pointer Alignment",
    battleCry: "int* p or int *p? The pointer points at YOU.",
    options: [
      {
        value: "Left",
        label: "The Type Hugger",
        code:
`int* count = nullptr;
const std::string* name = getName();
char* buffer = allocate(1024);
void* data = reinterpret_cast<void*>(ptr);`
      },
      {
        value: "Right",
        label: "The Name Hugger",
        code:
`int *count = nullptr;
const std::string *name = getName();
char *buffer = allocate(1024);
void *data = reinterpret_cast<void *>(ptr);`
      },
      {
        value: "Middle",
        label: "The Centrist",
        code:
`int * count = nullptr;
const std::string * name = getName();
char * buffer = allocate(1024);
void * data = reinterpret_cast<void *>(ptr);`
      }
    ]
  },

  {
    id: "AllowShortFunctionsOnASingleLine",
    name: "Short Functions on Single Line",
    battleCry: "One line or three? The getters demand an answer.",
    options: [
      {
        value: "None",
        label: "The Expander",
        code:
`class Widget {
    int width() {
        return width_;
    }
    int height() {
        return height_;
    }
    bool empty() {
        return size_ == 0;
    }
};`
      },
      {
        value: "All",
        label: "The Compressor",
        code:
`class Widget {
    int width() { return width_; }
    int height() { return height_; }
    bool empty() { return size_ == 0; }
};`
      },
      {
        value: "Empty",
        label: "The Pragmatist",
        code:
`class Widget {
    int width() {
        return width_;
    }
    int height() {
        return height_;
    }
    void reset() {}
};`
      }
    ]
  },

  {
    id: "BreakConstructorInitializers",
    name: "Break Constructor Initializers",
    battleCry: "The colon, the comma, the initializer. Where does the break fall?",
    options: [
      {
        value: "BeforeColon",
        label: "The Prelude",
        code:
`Player::Player(std::string name, int hp, int mp,
               Inventory inv)
    : name_(std::move(name))
    , hp_(hp)
    , mp_(mp)
    , inventory_(std::move(inv)) {}`
      },
      {
        value: "BeforeComma",
        label: "The Comma First",
        code:
`Player::Player(std::string name, int hp, int mp,
               Inventory inv)
    : name_(std::move(name))
    , hp_(hp)
    , mp_(mp)
    , inventory_(std::move(inv)) {}`
      },
      {
        value: "AfterColon",
        label: "The Follower",
        code:
`Player::Player(std::string name, int hp, int mp,
               Inventory inv) :
    name_(std::move(name)),
    hp_(hp),
    mp_(mp),
    inventory_(std::move(inv)) {}`
      }
    ]
  },

  {
    id: "SpaceBeforeParens",
    name: "Space Before Parentheses",
    battleCry: "if(x) or if (x)? A single space divides nations.",
    options: [
      {
        value: "ControlStatements",
        label: "The Balanced",
        code:
`void update() {
    if (ready) {
        for (auto& item : items) {
            while (item.pending()) {
                process(item);
            }
        }
    }
}`
      },
      {
        value: "Never",
        label: "The Tight",
        code:
`void update() {
    if(ready) {
        for(auto& item : items) {
            while(item.pending()) {
                process(item);
            }
        }
    }
}`
      },
      {
        value: "Always",
        label: "The Breather",
        code:
`void update () {
    if (ready) {
        for (auto& item : items) {
            while (item.pending ()) {
                process (item);
            }
        }
    }
}`
      }
    ]
  },

  {
    id: "NamespaceIndentation",
    name: "Namespace Indentation",
    battleCry: "Namespaces nest deep. Do their contents follow?",
    options: [
      {
        value: "None",
        label: "The Flat",
        code:
`namespace engine {
namespace rendering {

class Renderer {
    void draw();
};

} // namespace rendering
} // namespace engine`
      },
      {
        value: "All",
        label: "The Indenter",
        code:
`namespace engine {
    namespace rendering {

        class Renderer {
            void draw();
        };

    } // namespace rendering
} // namespace engine`
      },
      {
        value: "Inner",
        label: "The Hybrid",
        code:
`namespace engine {
namespace rendering {

    class Renderer {
        void draw();
    };

} // namespace rendering
} // namespace engine`
      }
    ]
  },

  {
    id: "AccessModifierOffset",
    name: "Access Modifier Offset",
    battleCry: "public, private, protected. How far do they stick out?",
    options: [
      {
        value: "-2",
        label: "The Outdenter",
        code:
`class Character {
public:
    void attack();
    void defend();

private:
    int hp_;
    int mp_;

protected:
    void regenerate();
};`
      },
      {
        value: "-1",
        label: "The Half-Step",
        code:
`class Character {
 public:
    void attack();
    void defend();

 private:
    int hp_;
    int mp_;

 protected:
    void regenerate();
};`
      },
      {
        value: "0",
        label: "The Inliner",
        code:
`class Character {
    public:
    void attack();
    void defend();

    private:
    int hp_;
    int mp_;

    protected:
    void regenerate();
};`
      }
    ]
  },

  {
    id: "ContinuationIndentWidth",
    name: "Continuation Indent Width",
    battleCry: "When a line wraps, how far does it drift? Set the continuation depth.",
    options: [
      {
        value: "2",
        label: "The Shallow",
        code:
`auto damage = baseDamage
  + weaponBonus
  + strengthModifier
  - targetArmor;

if (player.isAlive()
  && player.hasWeapon()
  && target.inRange()) {`
      },
      {
        value: "4",
        label: "The Standard",
        code:
`auto damage = baseDamage
    + weaponBonus
    + strengthModifier
    - targetArmor;

if (player.isAlive()
    && player.hasWeapon()
    && target.inRange()) {`
      },
      {
        value: "8",
        label: "The Deep",
        code:
`auto damage = baseDamage
        + weaponBonus
        + strengthModifier
        - targetArmor;

if (player.isAlive()
        && player.hasWeapon()
        && target.inRange()) {`
      }
    ]
  },

  // ============================================================
  // 4 FIGHTERS -- The Grand Finale
  // ============================================================

  {
    id: "BreakBeforeBraces",
    name: "Break Before Braces",
    battleCry: "Where do the braces go? Friendships have ended over less.",
    options: [
      {
        value: "Attach",
        label: "The Attacher",
        code:
`class Engine {
  void start() {
    if (fuel > 0) {
      ignite();
    } else {
      refuel();
    }
  }
};`
      },
      {
        value: "Allman",
        label: "The Allman",
        code:
`class Engine
{
  void start()
  {
    if (fuel > 0)
    {
      ignite();
    }
    else
    {
      refuel();
    }
  }
};`
      },
      {
        value: "Stroustrup",
        label: "The Stroustrup",
        code:
`class Engine {
  void start()
  {
    if (fuel > 0) {
      ignite();
    }
    else {
      refuel();
    }
  }
};`
      },
      {
        value: "Linux",
        label: "The Penguin",
        code:
`class Engine {
  void start()
  {
    if (fuel > 0) {
      ignite();
    } else {
      refuel();
    }
  }
};`
      }
    ]
  }
];
