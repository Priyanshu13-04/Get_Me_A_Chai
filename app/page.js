import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="text-white flex flex-col h-[43vh] justify-center items-center gap-2">
        <div className="font-bold flex gap-2 justify-center items-center text-3xl">
          Get me a Chai
          <span><img className="invertImg" width={88} src="/tea.gif" alt="" /></span>
        </div>

        <p>A crowdfunding platform for creators. Get funded by your fans and followers.</p>

        <div className="flex gap-4 pt-2">
          <Link href="/login">
            <button
              type="button"
              className="cursor-pointer text-white bg-gradient-to-r from-[#9575FF] via-[#6633EE] to-[#3B16A8] hover:bg-gradient-to-br font-medium rounded-full text-sm px-6 py-2.5 text-center leading-5 transition-all duration-500 ease-in-out hover:brightness-110 hover:shadow-[0_0_20px_rgba(102,51,238,0.45)] active:brightness-90"
            >
              Start here
            </button>
          </Link>

          <Link href="/about">
            <button
              type="button"
              className="cursor-pointer text-white bg-gradient-to-r from-[#9575FF] via-[#6633EE] to-[#3B16A8] hover:bg-gradient-to-br font-medium rounded-full text-sm px-6 py-2.5 text-center leading-5 transition-all duration-500 ease-in-out hover:brightness-110 hover:shadow-[0_0_20px_rgba(102,51,238,0.45)] active:brightness-90"
            >
              Read more
            </button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto text-white">
        <h1 className="text-center text-2xl my-4">Your Fans can buy you a Chai</h1>
        <div className="flex justify-around pt-6">
          <div className="flex flex-col items-center justify-center gap-2">
            <img className="bg-slate-400 rounded-full p-2" width={84} src="/man.gif" alt="" />
            <p className="font-bold text-center">Fans want to help</p>
            <p className="text-center">Your fans are available to support you</p>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <img className="bg-slate-400 rounded-full" width={84} src="/coin.gif" alt="" />
            <p className="font-bold text-center">Fans want to contribute</p>
            <p className="text-center">Your fans are willing to contribute financially</p>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <img className="bg-slate-400 rounded-full" width={84} src="/group.gif" alt="" />
            <p className="font-bold text-center">Fans want to collaborate</p>
            <p className="text-center">Your fans are ready to collaborate with you</p>
          </div>
        </div>
      </div>
    </>
  );
}
