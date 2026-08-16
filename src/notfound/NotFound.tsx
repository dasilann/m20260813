interface NotFoundProps {
  sender?: string;
}

export default function NotFound({ sender }: NotFoundProps) {
  if (sender === 'app') {
    return null;
  }

  return (
    <div>
      <h1>404 - Page Not Found</h1>
    </div>
  )
}