create table users(
    id serial primary key,
    name varchar(100) not null,
    email varchar(255) unique not null,
    password varchar(255) not null,
    role varchar(20) not null default 'customer' check( role in ('customer','admin')),

    email_verified boolean not null default FALSE,
    email_otp_hash varchar(255),
    email_otp_expires TIMESTAMP,
    otp_send_at TIMESTAMP,
    created_at timestamp default current_timestamp,
);

create table cart(
    id serial primary key,
    user_id integer not null unique,
    created_at timestamp default current_timestamp,
    foreign key (user_id) references users(id)
);

create table orders(
    id serial primary key,
    user_id integer not null ,
    foreign key (user_id) references users(id),
    total_amount integer not null CHECK (total_amount >= 0),
    status varchar(20) not null default 'pending' check(status in( 'pending',
    'confirmed',
    'shipped',
    'delivered',
    'cancelled')),
    payment_status varchar(28) not null default 'pending' check(payment_status in ('pending','paid')),
    shipping_address varchar(200) not null,
    created_at timestamp default current_timestamp
);

create table categories(
    id serial primary key,
    name varchar(28) not null,
    slug varchar(100) not null unique
);

create table products(
    id serial primary key,
    category_id integer not null,
    foreign key (category_id) references categories(id),
    name varchar(100) not null,
    description varchar(1000) default '',
    discount integer default 0 check(discount>=0 and discount<=100),
    brand varchar(30),
    created_at timestamp default current_timestamp
);

create table product_images(
    id serial primary key,
    product_id integer not null,
    image_url varchar(200) not null unique,
    is_primary boolean default false,
    foreign key (product_id) references products(id)
);

create table product_variants(
    id serial primary key,
    product_id integer not null,
    size varchar(3) not null check(size in ('S','M','L','XL','XXL')),
    color varchar(20),
    stock integer not null  check(stock>=0),
    price integer not null check(price>0),
    foreign key (product_id) references products(id),
    UNIQUE(product_id, size, color)
);


create table cart_items(
    id serial primary key,
    cart_id integer not null,
    variant_id integer not null,
    quantity integer not null check(quantity>0),
    foreign key (cart_id) references cart(id),
    foreign key (variant_id) references product_variants(id)
);

create table order_items(
    id serial primary key,
    order_id integer not null,
    variant_id integer not null,
    quantity integer not null check(quantity>0),
    price integer not null check(price>0),
    foreign key (order_id) references orders(id),
    foreign key (variant_id) references product_variants(id)
);