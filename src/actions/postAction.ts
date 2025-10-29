import { FETCH_POST_BUTTON_CLICKED } from "./types"

export const fetchPosts = () => {
    return {
        type: FETCH_POST_BUTTON_CLICKED,
        payload: [
            {
                userId: 1,
                id: 1,
                title: "Exploring React and Redux",
                body: "Redux helps manage complex application state in a predictable way."
            },
            {
                userId: 1,
                id: 2,
                title: "Understanding Async Actions",
                body: "With Redux Toolkit, handling async operations like API calls becomes much simpler."
            },
            {
                userId: 2,
                id: 3,
                title: "Styling in React",
                body: "You can style React components using CSS modules, styled-components, or Tailwind CSS."
            },
            {
                userId: 2,
                id: 4,
                title: "React Hooks Overview",
                body: "Hooks like useState and useEffect let you use React features without writing a class."
            },
            {
                userId: 3,
                id: 5,
                title: "State Management Comparison",
                body: "Comparing Redux, MobX, and Recoil to find the best state management approach for your app."
            }
        ]
    }
}