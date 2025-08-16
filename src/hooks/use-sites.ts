import { useEffect, useState } from "react";

import type { ISite } from "../models/site";
import { client } from "../api/client";

export const useSites = () => {
    const [data, setData] = useState<ISite[]>();

    useEffect(() => {
        client.get("/sites").then(res => res.data).then(data => {
            setData(data);
        })
    }, []);

    return data;
};
