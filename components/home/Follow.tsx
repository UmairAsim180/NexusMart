import Image from "next/image";

function Follow() {
    return (
        <section className="py-12 space-y-8 min-h-screen flex flex-col justify-center">
            <h2 className="text-center font-serif text-custom2 text-3xl">Follow us on Instagram</h2>
            <p className="text-custom2 text-center mx-auto w-1/2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque velit similique consequatur non id accusantium, quasi nemo sint reiciendis placeat. Cumque, tempore eos?</p>
            <div className="flex items-center">
                {
                    
                    Array.from({ length: 7 }, (_, i) => {
                        return (
                            <div key={i} className={`border w-full ${i % 2 == 0 ? 'h-[300px]' : 'h-[200px]'}`}>
                                <Image src={"/img/model1.png"} alt="model" width={500} height={500} className="object-cover h-full w-full" />
                            </div>
                        )
                    })
                }
            </div>
        </section>
    );
}

export default Follow;