export const modules = [
  {
    id: 1,
    title: "Module 1: Introduction to HTML",
    emoji: "🚀",
    description: "Let's start your coding adventure! HTML is like the building blocks of websites - just like LEGO blocks for the internet!",
    sections: [
      {
        subtitle: "What is HTML?",
        content: "HTML stands for HyperText Markup Language. Think of it as a special language that tells your web browser (like Chrome or Safari) how to show a webpage. It's like giving instructions to build a house - HTML tells the browser where to put the door, windows, and roof!",
        tip: "HTML is NOT a programming language - it's a markup language. That means it's used to organize and format content, not do calculations!"
      },
      {
        subtitle: "History of HTML",
        content: "HTML was created in 1991 by a smart guy named Tim Berners-Lee. He wanted a way to share documents over the internet. Since then, HTML has grown up and gotten better - just like how you grow and learn new things!",
      },
      {
        subtitle: "HTML vs CSS vs JavaScript",
        content: "Think of building a person: HTML is the skeleton (structure), CSS is the clothes and makeup (style), and JavaScript is the brain (makes it do things). All three work together to make awesome websites!",
        tip: "Remember: HTML = Structure, CSS = Style, JavaScript = Behavior"
      },
      {
        subtitle: "How the Web Works",
        content: "When you type a website address (URL) like www.fun-games.com, your browser sends a message to a computer called a 'server'. The server sends back HTML files, and your browser reads them to show you the website. It's like sending a letter and getting a reply, but super fast!",
      },
      {
        subtitle: "Tools Required",
        content: "To start coding HTML, you need two things: 1) A web browser (you already have one!) and 2) A code editor like VS Code (it's free!). Think of the code editor as your special notebook for writing HTML.",
      }
    ]
  },
  {
    id: 2,
    title: "Module 2: HTML Document Structure",
    emoji: "🏗️",
    description: "Every HTML page has a special structure - like how every house has walls, a roof, and a floor!",
    sections: [
      {
        subtitle: "Basic HTML Structure",
        content: "Every HTML page starts with special tags that tell the browser what type of document it is and how to display it.",
        code: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Webpage</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my first webpage!</p>
  </body>
</html>`,
        tip: "Always save your HTML files with a .html extension, like 'mypage.html'"
      },
      {
        subtitle: "<!DOCTYPE html>",
        content: "This tag tells the browser 'Hey! This is an HTML5 document!' It's like showing your ID card. Always put it at the very top of your HTML file.",
      },
      {
        subtitle: "<html> tag",
        content: "This is the root of your HTML document. Everything else goes inside it. Think of it as the big box that holds everything!",
      },
      {
        subtitle: "<head> tag",
        content: "The <head> contains information ABOUT your webpage that doesn't show on the page itself - like the page title, links to stylesheets, and other behind-the-scenes stuff.",
      },
      {
        subtitle: "<title> tag",
        content: "This shows up in the browser tab! It's the name of your webpage that appears at the top of the browser window.",
      },
      {
        subtitle: "<body> tag",
        content: "This is where ALL the visible content goes! Everything you see on a webpage - text, images, buttons, videos - all goes inside the <body> tag.",
      },
      {
        subtitle: "Comments in HTML",
        content: "Comments are notes you can write in your code that the browser ignores. They're great for reminding yourself what your code does!",
        code: `<!-- This is a comment - browsers ignore it! -->
<p>This text will show up</p>
<!-- You can write notes to yourself here -->`,
        tip: "Use comments to explain tricky parts of your code. Future you will thank you!"
      }
    ]
  },
  {
    id: 3,
    title: "Module 3: Basic HTML Elements",
    emoji: "📝",
    description: "Let's learn the basic building blocks for text on your webpage!",
    sections: [
      {
        subtitle: "Headings: <h1> to <h6>",
        content: "Headings are like titles in a book. <h1> is the biggest and most important, <h6> is the smallest. Use them to organize your content!",
        code: `<h1>This is a Main Title</h1>
<h2>This is a Subtitle</h2>
<h3>This is smaller</h3>
<h4>Getting smaller</h4>
<h5>Even smaller</h5>
<h6>The smallest heading</h6>`,
        tip: "Use only ONE <h1> per page - it's like having only one main title for your story!"
      },
      {
        subtitle: "Paragraph: <p>",
        content: "The <p> tag creates a paragraph of text. Use it for regular text content, just like paragraphs in a book!",
        code: `<p>This is a paragraph of text. It can be as long as you want!</p>
<p>This is another paragraph. Each paragraph gets its own space.</p>`,
      },
      {
        subtitle: "Line Break: <br>",
        content: "Want to start a new line without making a new paragraph? Use <br>! It's like pressing Enter on your keyboard.",
        code: `<p>This is line one<br>This is line two<br>This is line three</p>`,
        tip: "<br> doesn't need a closing tag! It's called a 'self-closing' tag."
      },
      {
        subtitle: "Horizontal Rule: <hr>",
        content: "The <hr> tag creates a horizontal line across the page. It's great for separating different sections!",
        code: `<p>Content above the line</p>
<hr>
<p>Content below the line</p>`,
      },
      {
        subtitle: "Preformatted Text: <pre>",
        content: "The <pre> tag keeps all your spaces and line breaks exactly as you type them. Perfect for showing code or poetry!",
        code: `<pre>
This    text     has
   weird    spacing
      but it will show
         exactly like this!
</pre>`,
      }
    ]
  },
  {
    id: 4,
    title: "Module 4: Text Formatting Tags",
    emoji: "✨",
    description: "Make your text look cool with special formatting tags!",
    sections: [
      {
        subtitle: "Bold: <b> vs <strong>",
        content: "Both make text bold, but <strong> tells the browser the text is really important, while <b> just makes it look bold.",
        code: `<p>This is <b>bold text</b> and this is <strong>important text</strong></p>`,
        tip: "Use <strong> for important stuff, <b> just for style. Screen readers will emphasize <strong> text!"
      },
      {
        subtitle: "Italic: <i> vs <em>",
        content: "<i> makes text italic (slanted). <em> means 'emphasis' and also makes text italic, but tells browsers the text is emphasized.",
        code: `<p>This is <i>italic</i> and this has <em>emphasis</em></p>`,
      },
      {
        subtitle: "Other Fun Formatting",
        content: "HTML has lots of ways to make text look different!",
        code: `<p>This is <u>underlined</u> text</p>
<p>This is <mark>highlighted</mark> text</p>
<p>This is <small>small</small> text</p>
<p>This is <del>deleted</del> and <ins>inserted</ins> text</p>`,
      },
      {
        subtitle: "Subscript & Superscript",
        content: "Subscript makes text appear below the line (like in H₂O). Superscript makes it appear above (like in E=mc²).",
        code: `<p>Water is H<sub>2</sub>O</p>
<p>Einstein's formula: E=mc<sup>2</sup></p>`,
        tip: "These are super useful for math and science!"
      },
      {
        subtitle: "Quotations",
        content: "Use <blockquote> for long quotes and <q> for short quotes inside paragraphs.",
        code: `<blockquote>
  "The only way to do great work is to love what you do." - Steve Jobs
</blockquote>

<p>My teacher said <q>practice makes perfect</q> and she's right!</p>`,
      }
    ]
  },
  {
    id: 5,
    title: "Module 5: HTML Attributes",
    emoji: "🎯",
    description: "Attributes are like special settings that give more information about HTML elements!",
    sections: [
      {
        subtitle: "What are Attributes?",
        content: "Attributes are extra information you add to HTML tags. They always go inside the opening tag and usually come in name='value' pairs.",
        code: `<p id="intro" class="highlight">This paragraph has attributes!</p>`,
        tip: "Think of attributes like accessories for your HTML elements - they add extra features!"
      },
      {
        subtitle: "The id Attribute",
        content: "The id gives a unique name to an element. It's like giving your pet a name - no two elements should have the same id!",
        code: `<h1 id="main-title">My Website</h1>
<p id="introduction">Welcome to my website!</p>`,
      },
      {
        subtitle: "The class Attribute",
        content: "Classes are used to group elements together. Multiple elements can have the same class, like how multiple students can be in the same class at school!",
        code: `<p class="important">This is important!</p>
<p class="important">This is also important!</p>
<p class="normal">This is normal text.</p>`,
      },
      {
        subtitle: "The style Attribute",
        content: "The style attribute lets you add CSS styling directly to an element. It's like choosing the color of a single LEGO brick!",
        code: `<p style="color: blue;">This text is blue!</p>
<p style="color: red; font-size: 20px;">This is big and red!</p>`,
      },
      {
        subtitle: "Other Cool Attributes",
        content: "HTML has many fun attributes you can use!",
        code: `<p title="This shows when you hover!">Hover over me!</p>
<p hidden>You can't see this text!</p>
<p contenteditable="true">You can edit this text!</p>`,
        tip: "Try the contenteditable attribute - it lets you edit text right on the webpage!"
      }
    ]
  },
  {
    id: 6,
    title: "Module 6: Links & Navigation",
    emoji: "🔗",
    description: "Links are what make the web 'web-like' - they connect pages together!",
    sections: [
      {
        subtitle: "Anchor Tag <a>",
        content: "The <a> tag creates clickable links. The href attribute tells it where to go when you click it!",
        code: `<a href="https://www.google.com">Go to Google</a>
<a href="about.html">About Page</a>`,
        tip: "href stands for 'hypertext reference' - fancy name for a web address!"
      },
      {
        subtitle: "Target Attribute",
        content: "The target attribute tells the browser how to open the link. Use _blank to open in a new tab!",
        code: `<a href="https://www.google.com" target="_blank">Open Google in new tab</a>
<a href="page2.html" target="_self">Open in same tab</a>`,
      },
      {
        subtitle: "Email and Phone Links",
        content: "You can create links that open email apps or call phone numbers!",
        code: `<a href="mailto:hello@example.com">Send me an email</a>
<a href="tel:+1234567890">Call me</a>`,
        tip: "Clicking an email link opens your email app automatically!"
      },
      {
        subtitle: "Bookmark Links",
        content: "You can link to specific sections on the same page using id attributes!",
        code: `<a href="#section2">Jump to Section 2</a>

<!-- Later on the page -->
<h2 id="section2">Section 2</h2>
<p>You jumped here!</p>`,
      }
    ]
  },
  {
    id: 7,
    title: "Module 7: Images & Media",
    emoji: "🖼️",
    description: "Let's add pictures, videos, and sounds to make your webpage awesome!",
    sections: [
      {
        subtitle: "The <img> Tag",
        content: "The <img> tag adds images to your webpage. The src attribute tells it which image to show!",
        code: `<img src="cute-cat.jpg" alt="A cute orange cat">
<img src="https://example.com/image.jpg" alt="An image from the internet">`,
        tip: "Always add an 'alt' attribute - it describes the image for people who can't see it!"
      },
      {
        subtitle: "Image Size",
        content: "You can control how big your image appears using width and height attributes!",
        code: `<img src="cat.jpg" alt="Cat" width="300" height="200">
<img src="dog.jpg" alt="Dog" width="400">`,
      },
      {
        subtitle: "Figure and Caption",
        content: "Use <figure> and <figcaption> to add a caption to your image - like a description below a photo!",
        code: `<figure>
  <img src="sunset.jpg" alt="Beautiful sunset">
  <figcaption>A beautiful sunset at the beach</figcaption>
</figure>`,
      },
      {
        subtitle: "Videos",
        content: "The <video> tag lets you add videos to your webpage! The controls attribute adds play/pause buttons.",
        code: `<video controls width="400">
  <source src="my-video.mp4" type="video/mp4">
  Your browser doesn't support videos.
</video>`,
        tip: "You can add 'autoplay' to make the video play automatically, but don't overuse it - it can be annoying!"
      },
      {
        subtitle: "Audio",
        content: "Add sound and music with the <audio> tag!",
        code: `<audio controls>
  <source src="cool-song.mp3" type="audio/mp3">
  Your browser doesn't support audio.
</audio>`,
      }
    ]
  },
  {
    id: 8,
    title: "Module 8: Lists",
    emoji: "📋",
    description: "Lists help organize information - like a shopping list or your favorite games!",
    sections: [
      {
        subtitle: "Ordered Lists <ol>",
        content: "Ordered lists show items with numbers. Use them when the order matters, like recipe steps!",
        code: `<ol>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ol>`,
        tip: "The browser automatically numbers the items for you!"
      },
      {
        subtitle: "Unordered Lists <ul>",
        content: "Unordered lists show items with bullet points. Use them when order doesn't matter!",
        code: `<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Oranges</li>
</ul>`,
      },
      {
        subtitle: "Nested Lists",
        content: "You can put lists inside lists - like having sub-categories!",
        code: `<ul>
  <li>Fruits
    <ul>
      <li>Apples</li>
      <li>Bananas</li>
    </ul>
  </li>
  <li>Vegetables
    <ul>
      <li>Carrots</li>
      <li>Broccoli</li>
    </ul>
  </li>
</ul>`,
        tip: "Nested lists are perfect for organizing complex information!"
      },
      {
        subtitle: "Description Lists <dl>",
        content: "Description lists are like a dictionary - they show terms and their definitions!",
        code: `<dl>
  <dt>HTML</dt>
  <dd>A markup language for creating webpages</dd>
  
  <dt>CSS</dt>
  <dd>A language for styling webpages</dd>
</dl>`,
      }
    ]
  },
  {
    id: 9,
    title: "Module 9: Tables",
    emoji: "📊",
    description: "Tables organize data in rows and columns - like a spreadsheet!",
    sections: [
      {
        subtitle: "Basic Table Structure",
        content: "Tables are made of rows (<tr>) and cells (<td>). Think of it like a checkerboard!",
        code: `<table>
  <tr>
    <td>Row 1, Cell 1</td>
    <td>Row 1, Cell 2</td>
  </tr>
  <tr>
    <td>Row 2, Cell 1</td>
    <td>Row 2, Cell 2</td>
  </tr>
</table>`,
        tip: "tr = table row, td = table data"
      },
      {
        subtitle: "Table Headers <th>",
        content: "Use <th> for header cells - they're like labels for your columns or rows!",
        code: `<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>Favorite Color</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>10</td>
    <td>Blue</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>11</td>
    <td>Green</td>
  </tr>
</table>`,
      },
      {
        subtitle: "Table Sections",
        content: "You can organize tables into <thead> (header), <tbody> (body), and <tfoot> (footer) sections!",
        code: `<table>
  <thead>
    <tr>
      <th>Subject</th>
      <th>Score</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Math</td>
      <td>95</td>
    </tr>
    <tr>
      <td>Science</td>
      <td>88</td>
    </tr>
  </tbody>
</table>`,
      },
      {
        subtitle: "Colspan and Rowspan",
        content: "Make cells span multiple columns or rows - like merging cells in a spreadsheet!",
        code: `<table>
  <tr>
    <th colspan="2">Student Information</th>
  </tr>
  <tr>
    <td>Name</td>
    <td>Alice</td>
  </tr>
  <tr>
    <td>Grade</td>
    <td>A+</td>
  </tr>
</table>`,
        tip: "colspan makes a cell stretch across columns, rowspan makes it stretch down rows!"
      }
    ]
  },
  {
    id: 10,
    title: "Module 10: Forms",
    emoji: "📝",
    description: "Forms let users send you information - like filling out a quiz or signing up!",
    sections: [
      {
        subtitle: "Basic Form Structure",
        content: "Every form starts with the <form> tag. Inputs are the fields where users type or click!",
        code: `<form>
  <label>Your Name:</label>
  <input type="text" name="username">
  
  <button type="submit">Submit</button>
</form>`,
        tip: "Always use <label> tags - they tell users what each input is for!"
      },
      {
        subtitle: "Text Input Types",
        content: "Different input types for different kinds of information!",
        code: `<input type="text" placeholder="Enter your name">
<input type="email" placeholder="Enter your email">
<input type="password" placeholder="Enter password">
<input type="number" placeholder="Enter your age">`,
      },
      {
        subtitle: "Radio Buttons and Checkboxes",
        content: "Radio buttons let you pick ONE option. Checkboxes let you pick MULTIPLE options!",
        code: `<p>Pick your favorite fruit:</p>
<input type="radio" name="fruit" value="apple"> Apple<br>
<input type="radio" name="fruit" value="banana"> Banana<br>

<p>Pick your hobbies:</p>
<input type="checkbox" name="hobby" value="reading"> Reading<br>
<input type="checkbox" name="hobby" value="gaming"> Gaming<br>`,
        tip: "Radio buttons with the same 'name' work together - you can only pick one!"
      },
      {
        subtitle: "Textarea and Select",
        content: "Textarea is for longer text. Select creates a dropdown menu!",
        code: `<textarea rows="4" placeholder="Write a message..."></textarea>

<select name="grade">
  <option>1st Grade</option>
  <option>2nd Grade</option>
  <option>3rd Grade</option>
</select>`,
      },
      {
        subtitle: "Required Fields",
        content: "Make fields required so users can't submit without filling them in!",
        code: `<input type="text" name="name" required>
<input type="email" name="email" required>`,
        tip: "Required fields must be filled out before the form can be submitted!"
      }
    ]
  },
  {
    id: 11,
    title: "Module 11: Semantic Elements",
    emoji: "🏛️",
    description: "Semantic tags tell the browser what different parts of your page mean!",
    sections: [
      {
        subtitle: "What are Semantic Elements?",
        content: "Semantic tags have meaning - they describe what the content is for. It's like labeling boxes when you move!",
        tip: "Using semantic tags makes your website better for search engines and people using screen readers!"
      },
      {
        subtitle: "Page Structure Tags",
        content: "These tags help organize your webpage into sections with clear purposes!",
        code: `<header>
  <h1>My Website</h1>
  <nav>
    <a href="#home">Home</a>
    <a href="#about">About</a>
  </nav>
</header>

<main>
  <article>
    <h2>My Blog Post</h2>
    <p>This is my article content...</p>
  </article>
  
  <aside>
    <h3>Related Links</h3>
  </aside>
</main>

<footer>
  <p>Copyright 2026</p>
</footer>`,
      },
      {
        subtitle: "Header, Nav, Main, Footer",
        content: "<header> is for the top of the page. <nav> is for navigation menus. <main> is for the main content. <footer> is for the bottom!",
        tip: "Think of these like parts of a book: header is the cover, nav is the table of contents, main is the chapters, and footer is the back cover!"
      },
      {
        subtitle: "Article, Section, Aside",
        content: "<article> is for independent content (like a blog post). <section> groups related content. <aside> is for side content!",
      },
      {
        subtitle: "Details and Summary",
        content: "Create collapsible sections that users can click to expand!",
        code: `<details>
  <summary>Click to see more info!</summary>
  <p>Surprise! Here's hidden content that shows when you click!</p>
</details>`,
        tip: "This is great for FAQs or hiding information until someone wants to see it!"
      }
    ]
  },
  {
    id: 12,
    title: "Module 12: Block vs Inline",
    emoji: "🧱",
    description: "Elements can be 'block' or 'inline' - it changes how they stack up on the page!",
    sections: [
      {
        subtitle: "Block Elements",
        content: "Block elements take up the full width available and start on a new line. They're like building blocks stacked on top of each other!",
        code: `<div>This is a block element</div>
<p>This is also block - it starts on a new line</p>
<h1>Headings are block too!</h1>`,
        tip: "Common block elements: <div>, <p>, <h1>-<h6>, <ul>, <ol>, <li>, <header>, <footer>"
      },
      {
        subtitle: "Inline Elements",
        content: "Inline elements only take up as much width as they need and don't start a new line. They flow with the text!",
        code: `<p>This is a paragraph with <span>inline element</span> and <a href="#">a link</a> inside it.</p>`,
        tip: "Common inline elements: <span>, <a>, <strong>, <em>, <img>"
      },
      {
        subtitle: "The Difference",
        content: "Block elements are like rectangles that stack up. Inline elements are like words in a sentence that flow together!",
      }
    ]
  },
  {
    id: 13,
    title: "Module 13: Iframes & Embeds",
    emoji: "🖼️",
    description: "Iframes let you put one webpage inside another - like a window to another site!",
    sections: [
      {
        subtitle: "What is an Iframe?",
        content: "An iframe is like a picture frame that shows another webpage inside your webpage!",
        code: `<iframe src="https://www.example.com" width="600" height="400"></iframe>`,
        tip: "iframe = inline frame"
      },
      {
        subtitle: "Embedding YouTube Videos",
        content: "You can embed YouTube videos using iframes! Just get the embed code from YouTube.",
        code: `<iframe width="560" height="315" 
  src="https://www.youtube.com/embed/VIDEO_ID" 
  title="YouTube video">
</iframe>`,
        tip: "On YouTube, click 'Share' then 'Embed' to get the code!"
      },
      {
        subtitle: "Embedding Google Maps",
        content: "Show a map on your webpage using Google Maps embed!",
        code: `<iframe 
  src="https://www.google.com/maps/embed?pb=..." 
  width="600" 
  height="450">
</iframe>`,
      }
    ]
  },
  {
    id: 14,
    title: "Module 14: HTML Entities",
    emoji: "🔣",
    description: "Special codes for showing special characters that have meaning in HTML!",
    sections: [
      {
        subtitle: "What are HTML Entities?",
        content: "Some characters like < and > have special meaning in HTML. To show them as text, you need special codes called entities!",
        tip: "Entities always start with & and end with ;"
      },
      {
        subtitle: "Common Entities",
        content: "Here are the most useful HTML entities you'll use!",
        code: `&lt; shows <
&gt; shows >
&amp; shows &
&nbsp; shows a space that won't break
&copy; shows ©
&hearts; shows ♥`,
      },
      {
        subtitle: "Using Entities",
        content: "Use entities when you want to show HTML code as text on your page!",
        code: `<p>To create a paragraph, use &lt;p&gt; tags!</p>`,
        tip: "This is how we show HTML code examples on webpages!"
      }
    ]
  },
  {
    id: 15,
    title: "Module 15: File Paths",
    emoji: "📁",
    description: "File paths tell the browser where to find images and other files!",
    sections: [
      {
        subtitle: "What is a File Path?",
        content: "A file path is like directions to find a file on your computer or the internet. It's like a treasure map!",
      },
      {
        subtitle: "Absolute Paths",
        content: "Absolute paths include the full URL - they start with http:// or https://",
        code: `<img src="https://www.example.com/images/cat.jpg" alt="Cat">
<a href="https://www.google.com">Google</a>`,
        tip: "Use absolute paths for files on other websites!"
      },
      {
        subtitle: "Relative Paths",
        content: "Relative paths are directions from where your HTML file is. They don't start with http://",
        code: `<img src="images/cat.jpg" alt="Cat">
<img src="../images/dog.jpg" alt="Dog">
<a href="about.html">About Page</a>`,
        tip: "Use ../ to go up one folder level!"
      },
      {
        subtitle: "Folder Structure",
        content: "Organize your files in folders! Common structure: images/, css/, js/",
      }
    ]
  },
  {
    id: 16,
    title: "Module 16: Meta Tags & SEO",
    emoji: "🔍",
    description: "Meta tags help search engines understand your website!",
    sections: [
      {
        subtitle: "What are Meta Tags?",
        content: "Meta tags go in the <head> section and give information about your webpage to browsers and search engines!",
      },
      {
        subtitle: "Important Meta Tags",
        content: "These meta tags help your website work better!",
        code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="A fun website for learning HTML!">
  <title>My Awesome Website</title>
</head>`,
        tip: "The viewport meta tag makes your site work on phones and tablets!"
      },
      {
        subtitle: "What is SEO?",
        content: "SEO (Search Engine Optimization) means making your website easy for Google and other search engines to find and understand!",
      },
      {
        subtitle: "Adding a Favicon",
        content: "A favicon is the tiny icon that shows in the browser tab!",
        code: `<link rel="icon" type="image/png" href="favicon.png">`,
        tip: "Favicons make your website look professional!"
      }
    ]
  },
  {
    id: 17,
    title: "Module 17: Accessibility",
    emoji: "♿",
    description: "Make your website usable for everyone, including people with disabilities!",
    sections: [
      {
        subtitle: "What is Accessibility?",
        content: "Accessibility means making your website work for everyone - including people who can't see well, can't hear, or use special devices to browse the web!",
        tip: "Good accessibility makes your website better for EVERYONE!"
      },
      {
        subtitle: "Alt Text for Images",
        content: "Always add alt text to images - it describes the image for people who can't see it!",
        code: `<img src="puppy.jpg" alt="A golden retriever puppy playing with a ball">`,
        tip: "Be descriptive! Instead of 'dog', write 'golden retriever puppy playing with a ball'"
      },
      {
        subtitle: "Semantic HTML",
        content: "Using the right tags (like <nav>, <article>, <button>) helps screen readers understand your page!",
      },
      {
        subtitle: "Keyboard Navigation",
        content: "Some people navigate websites using only a keyboard. Make sure your links and buttons work with Tab key!",
        tip: "Try navigating your website using only the Tab key and Enter - can you do it?"
      }
    ]
  },
  {
    id: 18,
    title: "Module 18: HTML Graphics",
    emoji: "🎨",
    description: "Draw and create graphics right in your webpage!",
    sections: [
      {
        subtitle: "Canvas Element",
        content: "The <canvas> element lets you draw graphics using JavaScript! It's like a digital drawing pad!",
        code: `<canvas id="myCanvas" width="400" height="300"></canvas>`,
        tip: "Canvas is great for games, animations, and custom drawings!"
      },
      {
        subtitle: "SVG Element",
        content: "SVG lets you create scalable vector graphics - shapes that look perfect at any size!",
        code: `<svg width="200" height="200">
  <circle cx="100" cy="100" r="50" fill="blue" />
  <rect x="50" y="50" width="100" height="50" fill="red" />
</svg>`,
        tip: "SVG images never get blurry when you zoom in!"
      },
      {
        subtitle: "Canvas vs SVG",
        content: "Canvas is like painting - pixels are drawn and stay that way. SVG is like building with shapes - you can always change them!",
      }
    ]
  },
  {
    id: 19,
    title: "Module 19: HTML APIs",
    emoji: "🛠️",
    description: "HTML5 has cool features for getting location, storing data, and more!",
    sections: [
      {
        subtitle: "What are HTML APIs?",
        content: "APIs are special features built into browsers that let your webpage do cool things like find your location or remember information!",
      },
      {
        subtitle: "Geolocation API",
        content: "The Geolocation API can find where the user is on a map (with their permission)!",
        tip: "You need JavaScript to use these APIs, but HTML5 makes them available!"
      },
      {
        subtitle: "Web Storage",
        content: "Web Storage lets you save information in the browser! localStorage saves forever, sessionStorage saves until the browser closes.",
        tip: "This is how websites remember your preferences!"
      },
      {
        subtitle: "Drag and Drop",
        content: "The Drag and Drop API lets users drag elements around the page!",
        code: `<div draggable="true">You can drag me!</div>`,
      }
    ]
  },
  {
    id: 20,
    title: "Module 20: Best Practices",
    emoji: "⭐",
    description: "Tips for writing clean, professional HTML code!",
    sections: [
      {
        subtitle: "Write Clean Code",
        content: "Use proper indentation so your code is easy to read. It's like keeping your room organized!",
        code: `<!-- Good! -->
<div>
  <h1>Title</h1>
  <p>Paragraph</p>
</div>

<!-- Bad! -->
<div><h1>Title</h1><p>Paragraph</p></div>`,
        tip: "Press Tab to indent! Most code editors do this automatically."
      },
      {
        subtitle: "Use Meaningful Names",
        content: "Give your ids and classes descriptive names so you know what they're for!",
        code: `<!-- Good! -->
<div id="user-profile" class="card highlighted">

<!-- Bad! -->
<div id="div1" class="x">`,
      },
      {
        subtitle: "Close Your Tags",
        content: "Always close your tags in the right order! Opening and closing tags should match like parentheses in math.",
        tip: "Think of tags like opening and closing doors - you have to close them in reverse order!"
      },
      {
        subtitle: "Validate Your HTML",
        content: "Use the W3C HTML Validator to check for mistakes in your code!",
      }
    ]
  },
  {
    id: 21,
    title: "Module 21: Deprecated Tags",
    emoji: "⚠️",
    description: "These old tags don't work anymore - don't use them!",
    sections: [
      {
        subtitle: "What are Deprecated Tags?",
        content: "Deprecated tags are old HTML tags that browsers don't support anymore. They've been replaced by better methods!",
        tip: "It's like how we don't use VHS tapes anymore - we use streaming instead!"
      },
      {
        subtitle: "Old Tags to Avoid",
        content: "Never use these tags - use CSS for styling instead!",
        code: `<!-- DON'T USE THESE! -->
<font color="red">Text</font>  ❌
<center>Centered text</center>  ❌
<marquee>Scrolling text</marquee>  ❌
<blink>Blinking text</blink>  ❌

<!-- USE CSS INSTEAD! -->
<p style="color: red;">Text</p>  ✅
<p style="text-align: center;">Centered</p>  ✅`,
      },
      {
        subtitle: "Why Were They Removed?",
        content: "These tags mixed content and style together. Modern web development separates HTML (structure) from CSS (style)!",
      }
    ]
  },
  {
    id: 22,
    title: "Module 22: Practice & Projects",
    emoji: "🚀",
    description: "Time to practice what you've learned with fun projects!",
    sections: [
      {
        subtitle: "Project Ideas for Kids",
        content: "Here are fun projects you can build to practice HTML!",
        tip: "Start simple and add more features as you learn!"
      },
      {
        subtitle: "Project 1: About Me Page",
        content: "Create a page about yourself with your name, age, hobbies, favorite things, and a picture!",
        code: `<!DOCTYPE html>
<html>
<head>
  <title>About Me</title>
</head>
<body>
  <h1>About Me</h1>
  <img src="my-photo.jpg" alt="My photo">
  <h2>My Hobbies</h2>
  <ul>
    <li>Playing video games</li>
    <li>Reading books</li>
    <li>Drawing</li>
  </ul>
</body>
</html>`,
      },
      {
        subtitle: "Project 2: Favorite Animals Page",
        content: "Make a page about your favorite animals with images, fun facts, and links to learn more!",
      },
      {
        subtitle: "Project 3: Simple Survey Form",
        content: "Create a fun survey with different types of inputs - text, radio buttons, checkboxes, and dropdowns!",
      },
      {
        subtitle: "Project 4: Recipe Page",
        content: "Write out your favorite recipe with ingredients (unordered list) and steps (ordered list)!",
      }
    ]
  },
  {
    id: 23,
    title: "Module 23: HTML + CSS + JS",
    emoji: "🔗",
    description: "How HTML works together with CSS and JavaScript!",
    sections: [
      {
        subtitle: "The Three Technologies",
        content: "HTML is structure, CSS is style, JavaScript is behavior. Together they make awesome websites!",
        tip: "Think of building a robot: HTML is the body, CSS is the paint/clothes, JavaScript is the brain!"
      },
      {
        subtitle: "Linking CSS to HTML",
        content: "Add a CSS file to your HTML to make it look pretty!",
        code: `<head>
  <link rel="stylesheet" href="styles.css">
</head>`,
      },
      {
        subtitle: "Adding JavaScript to HTML",
        content: "Add a JavaScript file to make your page interactive!",
        code: `<body>
  <!-- Your HTML content -->
  
  <script src="script.js"></script>
</body>`,
        tip: "Put the <script> tag at the end of <body> so the page loads faster!"
      },
      {
        subtitle: "Inline CSS and JS",
        content: "You can also add CSS and JavaScript directly in HTML, but separate files are better for big projects!",
        code: `<!-- Inline CSS -->
<p style="color: blue;">Blue text</p>

<!-- Inline JavaScript -->
<button onclick="alert('Hello!')">Click me</button>`,
      }
    ]
  },
  {
    id: 24,
    title: "Module 24: Advanced Concepts",
    emoji: "🎓",
    description: "Cool advanced HTML features for when you're ready to level up!",
    sections: [
      {
        subtitle: "Custom Data Attributes",
        content: "You can create your own custom attributes using data-* to store extra information!",
        code: `<div data-user-id="12345" data-user-name="Alex">
  User information
</div>`,
        tip: "JavaScript can read these data attributes to make your page interactive!"
      },
      {
        subtitle: "Lazy Loading Images",
        content: "Make images load only when they're about to appear on screen - this makes pages load faster!",
        code: `<img src="image.jpg" alt="Description" loading="lazy">`,
      },
      {
        subtitle: "Responsive Images",
        content: "Provide different image sizes for different screen sizes using srcset!",
        code: `<img src="small.jpg" 
     srcset="small.jpg 500w, 
             medium.jpg 1000w, 
             large.jpg 1500w" 
     alt="Responsive image">`,
        tip: "This helps phones load smaller images and desktops load bigger images!"
      },
      {
        subtitle: "HTML Templates",
        content: "The <template> tag holds HTML that won't be shown until JavaScript activates it!",
        code: `<template id="my-template">
  <div class="card">
    <h3>Template content</h3>
  </div>
</template>`,
      },
      {
        subtitle: "You're Ready!",
        content: "Congratulations! You've learned so much about HTML. Now go build something amazing! Remember: the best way to learn is by doing. Start creating your own webpages and have fun!",
        tip: "Keep practicing, stay curious, and don't be afraid to make mistakes - that's how we learn! 🌟"
      }
    ]
  }
];
