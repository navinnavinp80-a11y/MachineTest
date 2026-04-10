export const questions = [
  {
    id: 1,
    question: "Which hook is used to manage state in a functional component?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    answer: "useState"
  },
  {
    id: 2,
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Meta", "Twitter"],
    answer: "Meta"
  },
  {
    id: 3,
    question: "What is the correct syntax to pass a prop named 'user' to a component?",
    options: ["<User user={user} />", "<User prop={user} />", "<User value={user} />", "<User {user} />"],
    answer: "<User user={user} />"
  },
  {
    id: 4,
    question: "How do you run useEffect only once when the component mounts?",
    options: ["useEffect(fn)", "useEffect(fn, [])", "useEffect(fn, [state])", "useEffect(fn, null)"],
    answer: "useEffect(fn, [])"
  },
  {
    id: 5,
    question: "What does JSX stand for?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Xerox"],
    answer: "JavaScript XML"
  },
  {
    id: 6,
    question: "Which attribute is required when rendering a list of elements in React?",
    options: ["id", "key", "index", "ref"],
    answer: "key"
  },
  {
    id: 7,
    question: "What is the purpose of Virtual DOM?",
    options: ["To store data", "To improve performance", "To style components", "To handle APIs"],
    answer: "To improve performance"
  },
  {
    id: 8,
    question: "Which hook is used to access a DOM element directly?",
    options: ["useRef", "useState", "useMemo", "useCallback"],
    answer: "useRef"
  },
  {
    id: 9,
    question: "How do you handle a click event in React?",
    options: ["onclick={fn}", "onClick={fn}", "onPress={fn}", "clicked={fn}"],
    answer: "onClick={fn}"
  },
  {
    id: 10,
    question: "React components must start with a...",
    options: ["Lowercase letter", "Capital letter", "Number", "Special character"],
    answer: "Capital letter"
  }
];