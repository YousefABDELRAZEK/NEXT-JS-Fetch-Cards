// app/products/page.tsx
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function ProductsPage() {
    const api = await fetch('https://fakestoreapi.com/products');
    const res = await api.json();
    
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-4xl font-bold mb-8">Our Products</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {res.map((apifetched:any) => (
                    <Card key={apifetched.id} className="flex flex-col">
                        <CardHeader>
                            <img 
                                src={apifetched.image} 
                                alt={apifetched.title}
                                className="w-full h-48 object-contain mb-4"
                            />
                            <CardTitle className="line-clamp-2">{apifetched.title}</CardTitle>
                            <CardDescription>
                                <Badge variant="secondary">{apifetched.category}</Badge>
                            </CardDescription>
                        </CardHeader>
                        
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground line-clamp-3">
                                {apifetched.description}
                            </p>
                        </CardContent>
                        
                        <CardFooter className="flex justify-between items-center">
                            <span className="text-2xl font-bold">${apifetched.price}</span>
                            <Button>Add to Cart</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}