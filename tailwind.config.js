import withMT from "@material-tailwind/react/utils/withMT";

const tailwindConfig = withMT({
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
});

export default tailwindConfig;