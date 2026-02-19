import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function FullMovieCard(props: { number: number }) {
  return (
    // <ExampleWrapper>
    <CustomCard index={props.number} />
    // {/*<CustomCard />*/}
    // </ExampleWrapper>
  );
}

function CustomCard(props: { index: number }) {
  return (
    <Card
      className={`relative w-full max-w-sm overflow-hidden pt-0 ${props.index == 1 && "scale-105"} ${props.index == 0 && "scale-110"}`}
    >
      <div className="bg-primary absolute inset-0 z-30 aspect-video opacity-50 mix-blend-color" />

      <img
        src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Photo by mymind on Unsplash"
        title="Photo by mymind on Unsplash"
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale"
      />
      <CardHeader>
        <CardTitle>Small Title Movie</CardTitle>
        {/*<CardDescription>{props.index}</CardDescription>*/}
      </CardHeader>
      {/*<CardFooter></CardFooter>*/}
    </Card>
  );
}
