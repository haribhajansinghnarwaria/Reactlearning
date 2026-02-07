# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## nnpm create vite@latest
    provide some basic details 

## Install tailwind
    **npm install tailwindcss @tailwindcss/vite** This in Terminal
## in Vite.config.js
    ```
    import tailwindcss from '@tailwindcss/vite'
     plugins: [
    tailwindcss(),
  ],
    ```  
 ## indesx.cs
    replace all with `@import "tailwindcss";`

# Purpose 
    1. Useref()
    2. UseEffect()
    3. UseCallback()
## Youtube Vide Refernces
    [Link youtube](https://youtu.be/Lt4vy8hfc-s?si=-fh69MntLiI8J5Lz)

## UseState
    why we make all these varaiables as state variable 
    ```  const [pLength , SetpLength] = useState(8);
  const [numbersCheck, SetnumbersCheck] = useState(false);
  const [charsCheck, SetcharsCheck] = useState(false);
  const [password, SetPasssword] = useSatae(PasswordGenrator);
    ```
    Because as soon as they got changed The UI need to get updated , so by making then as state variable the react will take care of their rendering.

### PasswordeGenerator()
    We have to call this method several times so there should be a method or way to optimize this.

## UseCallback(fn, dependencies)
    useCallback is a React Hook that lets you cache a function definition between re-renders.
    `const cachedFn = useCallback(fn, dependencies)`
    Call useCallback at the top level of your component to cache a function definition between re-renders
    [Link](https://react.dev/reference/react/useCallback)

    What was the need of useCallback here ?
    Because we will call function password generator more often so better to cache it rather than calling again and again in between re-renders.
    For example when we change the length or tick the checbox in that case react re render the components as these are state variable and to generate the password we have to call this method passwordgenerator.

When we are calling this method Passwrodgenerator like this we are getting too many render records even if we don't use this call back because
```  const PasswordGenrator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let numb = "0123456789";
    let specialChars = "!@#$%^&*(){}[]"
    let pass = "";
    if(numbersCheck) str += numb ;
    if(charsCheck) str += specialChars;
    for(let i = 1 ; i <= pLength ; i++){
       let charAt = Math.floor(Math.random() * str.length + 1) 
       pass += str.charAt(charAt);
    }
    Setpassword(pass);

}, [pLength, numbersCheck,charsCheck])

PasswordGenrator();
```
here  we are updating a state variable inside the method and this component will render  every time when state variable assigned new value and again this method called so kind of infinite loop is there.
1. To counter thi issue we will use useEffect hook.

## useEffect 
    The useEffect hook in React handles side effects—such as API fetching, DOM manipulation, or timers—in functional components. It runs after every render by default but can be controlled using a dependency array to run only on mount (empty array []) or when specific values change. It also supports cleanup functions to prevent memory leaks. 
    <br/>
    ** Key Aspects of useEffect : **
    - **Syntax** : useEffect(setupFunction, ?dependencies)
    - **No Dependency Array** : Runs after every render
    - ** Empty Dependency Array [] **: Runs only once on mount
    - ** With Dependencies [props, state] : Runs on mount and whenever prop or state changes.

    - ** Cleanup Function** :  Returning a function from the setup function handles cleanup (e.g., clearing timers or subscriptions). 
## Commom Use cases:
    - Fetching data from an API.
    - Subscribing to services or setting up timers.
    - Directly updating the DOM. 
## Best Practices
    - Always include necessary dependencies in the dependency array to avoid using stale data.
    - Return a cleanup function for effects that set up subscriptions or listeners.
    - Keep effects focused; use multiple useEffect hooks for different, unrelated logic. 

## UseRef
    To get and stored the variable's reference 
## Window.navigator.clipboard 
    to copy
Passwordref.current?.select() to select the value which is getting copied

##
    Great question — this is a subtle but important distinction in React (and JavaScript in general):

### 🔑 Difference Between `onClick={getPassword}` vs `onClick={getPassword()}`
- **`onClick={getPassword}`**
  - You are **passing the function reference** to React.
  - React will call `getPassword` **only when the button is clicked**.
  - This is the correct way to attach event handlers.
  ```jsx
  <button onClick={getPassword}>Generate Password</button>
  ```

- **`onClick={getPassword()}`**
  - You are **calling the function immediately** during render.
  - Whatever `getPassword()` returns will be assigned to `onClick` (likely `undefined` if it doesn’t return a function).
  - This means the function runs **as soon as the component renders**, not when the button is clicked.
  ```jsx
  <button onClick={getPassword()}>Generate Password</button> 
  // ❌ Wrong — runs instantly, not on click
  ```

### ✅ Correct Usage
If you want the function to run **only when clicked**, do:
```jsx
<button onClick={getPassword}>Generate Password</button>
```

If you need to pass arguments, wrap it in an arrow function:
```jsx
<button onClick={() => getPassword("strong")}>Generate Strong Password</button>
```

---

👉 So:  
- `onClick={getPassword}` → **delays execution until click**.  
- `onClick={getPassword()}` → **executes immediately during render**.  

Would you like me to also show you a **practical example** where passing arguments with `onClick={() => ...}` is necessary, like generating different password lengths?