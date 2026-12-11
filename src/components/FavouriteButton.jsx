import { useToggleFavourite } from '../hooks/useToggleFavourite';

export default function FavouriteButton({ product }) {
  const toggle = useToggleFavourite();

  function handleClick(event) {
    event.preventDefault(); // the button sits inside a Link on the card
    toggle.mutate({ id: product.id, favourite: !product.favourite });
  }

  return (
    <span className="fav">
      <button
        type="button"
        className={product.favourite ? 'heart on' : 'heart'}
        onClick={handleClick}
        aria-label={product.favourite ? 'Remove from favourites' : 'Add to favourites'}
      >
        {product.favourite ? '♥' : '♡'}
      </button>
      {toggle.isPending && <small> saving…</small>}
      {toggle.isError && <small className="error"> Couldn't update. Try again.</small>}
    </span>
  );
}