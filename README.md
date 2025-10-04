1. What is JSX, and why is it used?
Answer: JSX is a syntex extention for javascript used in react. Its allows devloper to write HTML like code inside javascript, making the UI easyer to creat and understand.

why it use: (1) Makes code more readable exprassive.
(2) Enable writing UI components in a declarative way.
(3) Allows embbeding javascript expressions inside makeup.



2. What is the difference between State and Props?
answer: State=> (1) Local data stroage that is manage by the component itself.
(2) Mutable can be updated.
(3) Owned and manage by the component.

Props=> (1) Data pass from parent to children component.
(2) Immutable read-only.
(3) owned by parent, recieved by child.




3. What is the useState hook, and how does it work?
Answer: useState is a react hook that allows you to add state to functional components.
const [count, setCount] = useState(0)
count => state variable (hold data)
setCount => function to update state
0 => initial value



4. How can you share state between components in React?
Answer: There are several ways to share state between components:
Lifting State Up: keep the thate in parent component and pass it to childern via props.
Context API: Useful for global state that needs to be accessed by many components.



5. How is event handling done in React?
Answer: Event handling in react is similar to HTML but uses camelcase syntex and passes a function instead of a string. Event handlers are written as functions.
