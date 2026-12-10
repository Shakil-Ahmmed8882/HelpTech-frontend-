export default function ChatLoading() {
  return (
    <section aria-label="Loading chat" className="chat-page" role="status">
      <aside className="chat-inbox chat-loading-inbox">
        <div className="chat-inbox-heading"><span className="chat-skeleton chat-skeleton-title" /><span className="chat-skeleton chat-skeleton-button" /></div>
        <span className="chat-skeleton chat-skeleton-search" />
        {[0, 1, 2, 3].map((item) => (
          <div className="chat-loading-row" key={item}>
            <span className="chat-skeleton chat-skeleton-avatar" />
            <span className="chat-loading-copy"><span className="chat-skeleton chat-skeleton-name" /><span className="chat-skeleton chat-skeleton-preview" /></span>
          </div>
        ))}
      </aside>
      <div className="chat-thread chat-loading-thread">
        <div className="chat-skeleton chat-skeleton-thread-header" />
        <span className="chat-skeleton chat-skeleton-bubble chat-skeleton-bubble-left" />
        <span className="chat-skeleton chat-skeleton-bubble chat-skeleton-bubble-right" />
        <span className="chat-skeleton chat-skeleton-composer" />
      </div>
      <aside aria-hidden="true" className="chat-context chat-loading-context">
        <span className="chat-skeleton chat-skeleton-name" />
        <span className="chat-skeleton chat-skeleton-row" />
        <span className="chat-skeleton chat-skeleton-row" />
        <span className="chat-skeleton chat-skeleton-row" />
      </aside>
    </section>
  );
}
