import { Button } from "@/components/ui/button"

const page = () => {
  return (
    <div className="flex flex-col gap-4 p-8 max-w-100 mx-auto">
      <Button variant="outline" size="default">Button</Button>
      <Button variant="destructive" size="default">Button</Button>
      <Button disabled variant="secondary" size="default">Button</Button>
    </div>
  )
}
 
export default page