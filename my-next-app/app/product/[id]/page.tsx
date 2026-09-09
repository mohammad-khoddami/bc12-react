import getSingleProduct from "@/app/lib/getSingleProduct";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function SingleProductPage({
    params,
    // searchParams,
}: {
    params: Promise<{ id: string }>;
    // searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    // const filters = await searchParams;
    // console.log(filters);
    const { id } = await params;
    console.log(id);

    const result = await getSingleProduct(id);

    if (id === "5") {
        notFound();
    }

    if (!result.ok) {
        return (
            <div className="bg-red-400 text-red-900">
                <span>{result.message}</span>
            </div>
        );
    }

    const singleProduct = result.result;
    return (
        <div>
            <Image
                src="/images/iphone.webp"
                // src={singleProduct?.images[0]}
                alt="iphone"
                width={200}
                height={200}
            />
            {/* <img src="/images/iphone.webp" alt="iphone" /> */}

            <p>Product Name: {singleProduct?.title}</p>
        </div>
    );
}
