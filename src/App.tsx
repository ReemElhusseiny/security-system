import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { Button } from "./components/ui/button"

function App() {

  return (
    <>
 <div className="flex flex-col min-h-screen items-center justify-center bg-(--color-primary) text-white">
      <h1 className="text-4xl font-bold tracking-tight text-cyan-400 drop-shadow">
        React + TypeScript + Tailwind v4
      </h1>
      {/* <Button > Click </Button>
        <div className="w-[500px] p-8">
      <Accordion>
        <AccordionItem value="item-1">
          <AccordionTrigger>What is shadcn/ui?</AccordionTrigger>

          <AccordionContent>
            shadcn/ui is a collection of reusable components that you can
            copy into your project and customize.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger>Is shadcn a component library?</AccordionTrigger>

          <AccordionContent>
            Not exactly. The component source code is added directly to your
            project.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3">
          <AccordionTrigger>Can I customize it?</AccordionTrigger>

          <AccordionContent>
            Yes. You own the component code and can modify it however you want.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div> */}
    </div>
    </>
  )
}

export default App
