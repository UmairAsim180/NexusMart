import { Button } from "../ui/button";

function Features() {
    return (
        
        <section className="w-full bg-custom1 h-[60vh] flex ">
            <div className="left h-full w-[55%] bg-white overflow-hidden shrink-0" style={{ clipPath: "polygon(0 0, 100% 0%, 88% 100%, 0% 100%" }}>
                <img src="/img/image.png" alt="image" className="object-contain h-full w-full" />
            </div>
            <div className="right p-6 flex flex-col justify-around">
                <h3 className="text-custom2 text-sm font-semibold">Women Collections</h3>
                <h2 className="font-serif text-3xl text-custom2">Peaky Blinderd</h2>
                <h4 className="underline uppercase text-sm font-semibold">Description</h4>
                <p className="text-custom2">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis, obcaecati ducimus cumque quod recusandae perspiciatis a praesentium tenetur facere pariatur, doloribus cum voluptatibus?</p>
                <div className="flex gap-3 items-center">
                    <h4>Size: </h4>
                    <Button>S</Button>
                </div>
                <h2 className="f">$100.00</h2>
                <Button size={"lg"} className="w-fit px-12">Buy Now</Button>
            </div>
        </section>
    );
}

export default Features;