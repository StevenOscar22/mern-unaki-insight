import { useEffect } from "react";

type Props = {
    title?: string;
    children: React.ReactNode;
};

export default function Page({ title, children }: Props) {
    useEffect(() => {
        if (title) {
            document.title = title;
        }
    }, [title]);

    return children;
}
