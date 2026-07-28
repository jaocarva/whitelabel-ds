"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="flex flex-wrap items-start gap-4 rounded-lg border border-border bg-card p-6">
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-8 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Whitelabel DS
        </h1>
        <p className="text-muted-foreground">
          shadcn/ui white-label starter. Rebrand editando{" "}
          <code className="rounded bg-muted px-1.5 py-0.5">
            src/app/theme.css
          </code>
          . Veja <code className="rounded bg-muted px-1.5 py-0.5">README.md</code>.
        </p>
      </header>

      <Section title="Button">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Separator orientation="vertical" className="h-9" />
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button disabled>Disabled</Button>
      </Section>

      <Section title="Badge">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </Section>

      <Section title="Input / Label / Textarea">
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="hi@exemplo.com" />
        </div>
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="msg">Mensagem</Label>
          <Textarea id="msg" placeholder="Diga alguma coisa..." />
        </div>
      </Section>

      <Section title="Checkbox / Switch">
        <div className="flex items-center gap-2">
          <Checkbox id="terms" />
          <Label htmlFor="terms">Aceito os termos</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="notif" />
          <Label htmlFor="notif">Notificações</Label>
        </div>
      </Section>

      <Section title="Select">
        <Select>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Escolha um framework" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="next">Next.js</SelectItem>
            <SelectItem value="remix">Remix</SelectItem>
            <SelectItem value="astro">Astro</SelectItem>
          </SelectContent>
        </Select>
      </Section>

      <Section title="Avatar">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>JC</AvatarFallback>
        </Avatar>
      </Section>

      <Section title="Alert">
        <Alert className="max-w-md">
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>
            Você pode customizar os tokens em globals.css.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive" className="max-w-md">
          <AlertTitle>Erro</AlertTitle>
          <AlertDescription>Algo deu errado.</AlertDescription>
        </Alert>
      </Section>

      <Section title="Card">
        <Card className="w-80">
          <CardHeader>
            <CardTitle>Conta do cliente</CardTitle>
            <CardDescription>Gerencie suas preferências.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Conteúdo do card com layout padrão.
            </p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Salvar</Button>
          </CardFooter>
        </Card>
      </Section>

      <Section title="Tabs">
        <Tabs defaultValue="conta" className="w-96">
          <TabsList>
            <TabsTrigger value="conta">Conta</TabsTrigger>
            <TabsTrigger value="senha">Senha</TabsTrigger>
          </TabsList>
          <TabsContent value="conta" className="text-sm text-muted-foreground">
            Configurações da conta.
          </TabsContent>
          <TabsContent value="senha" className="text-sm text-muted-foreground">
            Alterar senha.
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Dialog / DropdownMenu">
        <Dialog>
          <DialogTrigger asChild><Button variant="outline">Abrir dialog</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirmar ação</DialogTitle>
              <DialogDescription>
                Essa ação não pode ser desfeita.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Cancelar</Button>
              <Button>Confirmar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="outline">Menu</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Minha conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Configurações</DropdownMenuItem>
            <DropdownMenuItem>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Accordion">
        <Accordion type="single" collapsible className="w-80">
          <AccordionItem value="item-1">
            <AccordionTrigger>O que é Whitelabel DS?</AccordionTrigger>
            <AccordionContent>
              Um design system baseado em shadcn/ui com base-ui primitives.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Como customizar tokens?</AccordionTrigger>
            <AccordionContent>
              Edite o arquivo <code>globals.css</code> na Fase 2.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      <Section title="Alert Dialog">
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="outline">Abrir alert dialog</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
              <AlertDialogDescription>
                Essa ação é irreversível.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction>Excluir</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Section>

      <Section title="Aspect Ratio">
        <div className="w-64">
          <AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              16 / 9
            </div>
          </AspectRatio>
        </div>
        <div className="w-40">
          <AspectRatio ratio={1} className="rounded-lg bg-muted">
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              1 / 1
            </div>
          </AspectRatio>
        </div>
      </Section>

      <Section title="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Início</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/componentes">Componentes</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Section>

      <Section title="Calendar">
        <Calendar mode="single" />
      </Section>

      <Section title="Carousel">
        <div className="w-72 px-12">
          <Carousel>
            <CarouselContent>
              <CarouselItem>
                <div className="flex aspect-video items-center justify-center rounded-lg bg-muted text-sm">
                  Slide 1
                </div>
              </CarouselItem>
              <CarouselItem>
                <div className="flex aspect-video items-center justify-center rounded-lg bg-muted text-sm">
                  Slide 2
                </div>
              </CarouselItem>
              <CarouselItem>
                <div className="flex aspect-video items-center justify-center rounded-lg bg-muted text-sm">
                  Slide 3
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Section>

      <Section title="Collapsible">
        <Collapsible className="w-64">
          <CollapsibleTrigger asChild><Button variant="outline" className="w-full justify-between">Mostrar detalhes</Button></CollapsibleTrigger>
          <CollapsibleContent className="mt-2 rounded-lg border p-3 text-sm text-muted-foreground">
            Conteúdo colapsável aqui.
          </CollapsibleContent>
        </Collapsible>
      </Section>

      <Section title="Command">
        <div className="w-72 rounded-xl border shadow-md">
          <Command>
            <CommandInput placeholder="Buscar componente..." />
            <CommandList>
              <CommandEmpty>Nenhum resultado.</CommandEmpty>
              <CommandGroup heading="Componentes">
                <CommandItem>Button</CommandItem>
                <CommandItem>Input</CommandItem>
                <CommandItem>Select</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </Section>

      <Section title="Context Menu">
        <ContextMenu>
          <ContextMenuTrigger className="flex h-20 w-48 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            Clique com botão direito
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Editar</ContextMenuItem>
            <ContextMenuItem>Duplicar</ContextMenuItem>
            <ContextMenuItem variant="destructive">Excluir</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Section>

      <Section title="Drawer">
        <Drawer>
          <DrawerTrigger asChild><Button variant="outline">Abrir drawer</Button></DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer</DrawerTitle>
              <DrawerDescription>Conteúdo do drawer de baixo.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <Button variant="outline">Fechar</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Section>

      <Section title="Hover Card">
        <HoverCard>
          <HoverCardTrigger asChild><Button variant="link">@exemplo</Button></HoverCardTrigger>
          <HoverCardContent>
            <p className="text-sm font-medium">Whitelabel DS</p>
            <p className="text-xs text-muted-foreground">Design system da Bullet.</p>
          </HoverCardContent>
        </HoverCard>
      </Section>

      <Section title="Input Group">
        <InputGroup className="w-72">
          <InputGroupAddon align="inline-start">
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="exemplo.com" />
        </InputGroup>
        <InputGroup className="w-64">
          <InputGroupInput placeholder="Buscar..." />
          <InputGroupAddon align="inline-end">
            <InputGroupText>⌘K</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Section>

      <Section title="Input OTP">
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </Section>

      <Section title="Menubar">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Arquivo</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Novo</MenubarItem>
              <MenubarItem>Abrir</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Salvar</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Editar</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Desfazer</MenubarItem>
              <MenubarItem>Refazer</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Section>

      <Section title="Navigation Menu">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Componentes</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-48 gap-1 p-2">
                  <NavigationMenuLink href="#">Button</NavigationMenuLink>
                  <NavigationMenuLink href="#">Input</NavigationMenuLink>
                  <NavigationMenuLink href="#">Select</NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className="px-3">
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Section>

      <Section title="Pagination">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Section>

      <Section title="Popover">
        <Popover>
          <PopoverTrigger asChild><Button variant="outline">Abrir popover</Button></PopoverTrigger>
          <PopoverContent>
            <p className="text-sm">Conteúdo do popover aqui.</p>
          </PopoverContent>
        </Popover>
      </Section>

      <Section title="Progress">
        <div className="flex w-72 flex-col gap-4">
          <Progress value={33} />
          <Progress value={66} />
          <Progress value={100} />
        </div>
      </Section>

      <Section title="Radio Group">
        <RadioGroup defaultValue="next">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="next" id="r-next" />
            <Label htmlFor="r-next">Next.js</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="remix" id="r-remix" />
            <Label htmlFor="r-remix">Remix</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="astro" id="r-astro" />
            <Label htmlFor="r-astro">Astro</Label>
          </div>
        </RadioGroup>
      </Section>

      <Section title="Resizable">
        <div className="h-40 w-80 rounded-lg border">
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel defaultSize={50}>
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Esquerda
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50}>
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Direita
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Section>

      <Section title="Scroll Area">
        <ScrollArea className="h-40 w-56 rounded-lg border p-3">
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i} className="text-sm text-muted-foreground">
              Item {i + 1}
            </p>
          ))}
        </ScrollArea>
      </Section>

      <Section title="Sheet">
        <Sheet>
          <SheetTrigger asChild><Button variant="outline">Abrir sheet</Button></SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet</SheetTitle>
              <SheetDescription>Conteúdo do painel lateral.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Sheet>
          <SheetTrigger asChild><Button variant="outline">Sheet esquerda</Button></SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Sheet Esquerda</SheetTitle>
              <SheetDescription>Painel deslizante da esquerda.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </Section>

      <Section title="Skeleton">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <Skeleton className="h-24 w-72" />
        </div>
      </Section>

      <Section title="Slider">
        <div className="flex w-72 flex-col gap-6">
          <Slider defaultValue={[40]} />
          <Slider defaultValue={[20, 70]} />
        </div>
      </Section>

      <Section title="Table">
        <Table className="w-auto min-w-80">
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Valor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Whitelabel DS</TableCell>
              <TableCell>Ativo</TableCell>
              <TableCell>R$ 0</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Bullet App</TableCell>
              <TableCell>Em progresso</TableCell>
              <TableCell>R$ 100</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Section>

      <Section title="Toggle">
        <Toggle>B</Toggle>
        <Toggle variant="outline">I</Toggle>
        <Toggle aria-pressed>U</Toggle>
        <Toggle size="sm">Sm</Toggle>
        <Toggle size="lg">Lg</Toggle>
        <Toggle disabled>Off</Toggle>
      </Section>

      <Section title="Toggle Group">
        <ToggleGroup type="multiple">
          <ToggleGroupItem value="bold">B</ToggleGroupItem>
          <ToggleGroupItem value="italic">I</ToggleGroupItem>
          <ToggleGroupItem value="underline">U</ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" variant="outline">
          <ToggleGroupItem value="left">L</ToggleGroupItem>
          <ToggleGroupItem value="center">C</ToggleGroupItem>
          <ToggleGroupItem value="right">R</ToggleGroupItem>
        </ToggleGroup>
      </Section>

      <Section title="Tooltip">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild><Button variant="outline">Hover me</Button></TooltipTrigger>
            <TooltipContent>Dica de ferramenta</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild><Button>Outro</Button></TooltipTrigger>
            <TooltipContent side="right">À direita</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Section>
    </main>
  );
}
