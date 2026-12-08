"use client"

import Image from "next/image"
import notFound from "./assets/images/404.png"
import { Button } from "@/components/ui/button"

const notFoundpage = () => {
  return (
    <section className="w-full min-h-[80vh] py-10 md:py-20">
      <div className="max-w-7xl container flex flex-col items-center justify-center">
       <Image src={notFound} width={400} height={400} sizes="(max-width: 640px) 280px, 400px" quality={70} alt="404 not found" className="mx-auto h-auto w-[280px] sm:w-[400px]" />
        <p className="text-center font-bold text-base text-light-muted mt-2">The page you are looking for does not exist.</p>
        <Button variant="default" className="mt-4" onClick={() => window.history.back()}>Go Back</Button>
      </div>
    </section>
  )
}

export default notFoundpage
