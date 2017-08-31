<<<<<<< HEAD
 /**
  * Utilities for seg component
  *
  */
 (function (factory) {
 	if (typeof define === 'function' && define.amd) {
 		// AMD. Register as an anonymous module.
 		define(['jquery', window, window.document], factory);
 	} else if (typeof module === 'object' && module.exports) {
 		// Node/CommonJS
 		if(window) {
            exports = module.exports = factory(window.jQuery, window, window.document);
 		}else if(global) {
            exports = module.exports = factory({}, this, this.document);
 		}else {
            exports = module.exports = factory({}, this, {});
        }

 	} else {
 		// Browser globals
 		window.Misc = factory(jQuery, window, window.document);
 	}
}(function( $, window, document, undefined ){
    var Misc = {
            /**
             *  Serialize form into json format
             *
             *  @param { string } name class or id of the html element to embed the loader
             *  @return { object } form into json
             *
             */
            formToJson: function( selector ){
                var o = {}, a = [];
                if( $.prototype.isPrototypeOf(selector) ){
                    a = selector.serializeArray();
                }
                else{
                    a = $(selector).serializeArray();
                }

                $.each( a, function() {
                    if ( o[ this.name ] !== undefined ) {
                        if ( ! o[this.name].push ) {
                            o[ this.name ] = [ o[ this.name ] ];
                        }

                        o[ this.name ].push( this.value || '' );

                    } else {
                        o[ this.name ] = this.value || '';
                    }
                });

                return o;

            }

           /**
             * Helps in the process of making a ajax requests
             *
             * @param { object } Options for configuring the ajax request
             * @param { object } data object to be sent
             */
        ,   ajaxHandler: function( options, data ) {

                 var result
                 ,   defaults = {
                         type: 'post'
                     ,   url: 'index.php'
                     ,   data: data
                     ,   async: false
                     ,   success: function( data ) {
                                 result = data;
                         }

                     ,   error: function ( XMLHttpRequest, textStatus, errorThrown ) {
                                 console.log( "error :" + XMLHttpRequest.responseText );
                         }
                     }

                 // Merge defaults and options
                 options = $.extend( {}, defaults, options );

                 // Do the ajax request
                 $.ajax( options );

                 // Return the response object
                 return result;

            }

            /**
            * Given an array of required fields, this function
            * checks whether the second argument have them
            */
        ,   validateEmptyFields: function( required, objectData, errors ) {


                $.each( required, function( key, value ) {

                    if ( objectData[ value ] == null || objectData[ value ] == "" ) {

                        errors.push( value );

                    }

                });

                return errors;

            }

            /**
            * Given an array of required fields, this function
            * checks whether the second argument have them
            */
        ,   validateEmptyObjectAttrs: function( _object, errors ) {

                $.each( _object, function( key, value ) {

                    if ( value == null || value == "" ) {

                        errors.push( key );

                    }

                });

                return errors;

            }

            /**
            *
            * Validate only numbers
            * @param { string } the string to validate
            *
            */
        ,   justNumbers: function( value ){

                var pattern = /^\d+$/
                ,   exp = new RegExp( pattern );


                if( typeof value == 'undefined' )
                    return false;


                return exp.test( value );

            }

            /**
            *
            * Validate only letters
            * @param { string } the string to validate
            *
            */
        ,   justLetters: function( value ){

                var pattern = /^[ñA-Za-z _]*[ñA-Za-z][ñA-Za-z _]*$/
                ,   exp = new RegExp( pattern );


                if( typeof value == 'undefined' )
                    return false;


                return exp.test( value );

            }

            /**
            * Converts latin string to anglo
            *
            * @param { string } the string to be sanitized
            * @param { bool } numbers are allowed or not
            * @param { bool } special characters are allowed or not
            * @param { bool } blank spaces are allowed or not
            * @param { string } blank spaces are allowed or not
            * @param { string } blank spaces are replaced to
            * @return { string } the string sanitized
            *
            */
        ,   latinToAnglo: function( value, allowNumbers, allowSpecial, allowSpaces, replace ){

                if( typeof replace == 'undefined' || replace == null )
                    replace = '';

                value = value.replace(/[ÀÁÂÃÄÅ]/,"A");
                value = value.replace(/[àáâãäå]/,"a");
                value = value.replace(/[ÈÉÊË]/,"E");
                value = value.replace(/[èéêë]/,"e");
                value = value.replace(/[íìîï]/,"i");
                value = value.replace(/[ÍÌÎÏ]/,"I");
                value = value.replace(/[óòôö]/,"o");
                value = value.replace(/[ÒÓÔÖ]/,"O");
                value = value.replace(/[úùûü]/,"u");
                value = value.replace(/[ÚÙÛÜ]/,"U");
                value = value.replace(/[çÇ]/,"c");
                value = value.replace(/[ñ]/,"n");
                value = value.replace(/[Ñ]/,"N");

                if( ! allowNumbers )
                    value = value.replace(/[1234567890]/g, '');

                if( ! allowSpecial )
                    value = value.replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '' );

                if( ! allowSpaces )
                    value = value.replace( /[  ]/g, replace);

                return value;
            }

            /**
            * Check whether an string is a correct email
            * @param { str } String to test
            * @return { bool }
            */
        ,   isEmail: function( string ) {

                var emailExpression = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

                return emailExpression.test( string );
            }

            /**
            * Sets a countdown
            *
            * @param { object } arguments to set: count, limit, selector, callback
            * @return { function } the callback passed, return otherwise
            *
            */
        ,   setCountdown: function( args ){

                var counter=setInterval( reverse, 1000); //1000 will  run it every 1 second

                function reverse(){

                    args.count = args.count - 1;

                    if ( args.count <= args.limit    ) {

                        clearInterval( counter);

                        if ( args.callback !== null ) {

                            args.callback.call();
                        }

                        return;
                    }

                    $( args.selector ).text( args.count );
                }
            }

            /**
            * Sets a countdown a display the text in a HTML Object, triggers a function callback when reaches the limit
            *
            * @param { object } args with data {

                        duration: ( int ) duration in milliseconds
                    ,   interval: ( int ) interval of the count down in milliseconds
                    ,   limit: ( int ) limit until callback executes
                    ,   selector: ( string ) jQuery selector string
                    ,   callback: ( function ) function callback
                }
            *
            * @return { function } Callback function
            *
            */
        ,   humanCountDown: function( args ){

                var counter = setInterval( humanReverse, 1000)
                ,   _this = this;

                function humanReverse(){

                    args.duration = args.duration - args.interval;

                    var mom = moment( args.duration ).format( 'mm:ss' );

                    if ( args.duration < args.limit ) {

                        clearInterval( counter);

                        if ( args.callback !== null ) {

                            args.callback.call();
                        }

                        return;
                    }

                    $( args.selector ).text( mom );
                }

            }

        ,   showNotification: function( type, message, time ){

                var div = $( '<div>' ),
                    span = $( '<span>' ),
                    elmIcon = $( '<i>' );

                span.html( message );

                div.addClass('global-notification');
                div.addClass( type ); //error, success, warning, info
                div.css('display', 'none');
                div.append(elmIcon);
                div.append(span);

                $( 'body' ).append( div );
                $( '.global-notification' ).fadeIn();

                // $( '.global-notification' ).removeClass( 'error, success, warning, info' );
                // $( '.global-notification' ).addClass( type );
                // $( '.global-notification' ).text( message );
                // $( '.global-notification' ).fadeIn();

                this.closeOnClickOut( div[0], true );

                if( time != 0 ){
                    setTimeout( function(){
                        $( '.global-notification' ).fadeOut( 'normal', function(){ $(this).remove(); } );
                    }, time);

                    return;
                }
            }

            /**
            * validates if object is empty
            *
            */
        ,   isEmptyObject: function( obj ){

                // Speed up calls to hasOwnProperty
                var hasOwnProperty = Object.prototype.hasOwnProperty;

                // null and undefined are "empty"
                if (obj == null) return true;

                // Assume if it has a length property with a non-zero value
                // that that property is correct.
                if (obj.length && obj.length > 0)    return false;
                if (obj.length === 0)  return true;

                // Otherwise, does it have any properties of its own?
                // Note that this doesn't handle
                // toString and toValue enumeration bugs in IE < 9
                for (var key in obj) {
                    if (hasOwnProperty.call(obj, key)) return false;
                }

                return true;
            }

            /**
            * Hides an element when it is clicked outiside
            * @param { string } string for the jQuery selector like: ".my-class"
            * @return { null }
            */
        ,   closeOnClickOut: function( selector, remove, callback ) {

                if ( typeof remove == 'undefined' );
                        remove = false;

                $( document ).mouseup( function( e ) {

                    if ( ! $( selector ).is( ":visible" ) ) {
                        return;
                    }

                    if ( $( selector ).has( e.target ).length === 0 ) {

                        if( remove ){
                            $( selector ).fadeOut('normal', function() {
                                $( this ).remove();
                            });
                        }else{
                            $( selector ).fadeOut();
                        }
                        if ( callback != null ) {
                            callback.call();
                        }
                    }
                });

            }

            /**
            * Sets dots in numbers
            *
            * @param { numeric } the number to be changed
            * @return { string } the number with dots
            *
            */
        ,   numberDots: function( num ){

                var number = new String( num );

                var result = '';

                while( number.length > 3 ){

                 result = '.' + number.substr(number.length - 3) + result;

                 number = number.substring(0, number.length - 3);

                }

                result = number + result;

                return result;

            }

            /**
            * Clear all window intervals started previously
            *
            */
        ,   clearAllIntervals: function(){

                var interval_id = window.setInterval("", 9999);
                // Get a reference to the last interval +1
                for (var i = 1; i < interval_id; i++)
                    window.clearInterval( i );
            }

            /**
            * Show modal window and render a template, runs a callback function too
            *
            * @param { object } configuration object {

                  @param { string } modal header title
                , @param { string } html content
                , @param { numeric } width
                , @param { numeric } height
                , @param { function } a callback function to be called after show
            }
            *
            */
        ,   showModalWindow: function( config ){
                // console.log( config );

                if( !({}).toString.call(config).slice(8,-1) === 'Object' )
                    return;

                var modalHtml = '<div class="modal-over-screen"></div><div class="box-modal-single">';
                modalHtml += '<a href="../images" class="close-modal-button"></a>';
                if( typeof config.title != undefined){
                    modalHtml += '<h4 class="title-modal-single">'+config.title+'</h4>';
                }
                modalHtml += '<div class="content-modal-single">'+config.content+'</div>';
                modalHtml += '</div>';

                $( 'body ').append( modalHtml );

                //estilos a la ventana modal
                $( '.box-modal-pqr' ).css({
                    'display': 'none',
                    'position': 'fixed',
                    'z-index': '99999',
                    'left': '50%',
                    'top': '50%',
                    'width': config.width - 28,
                    'height': config.height - 28,
                    'margin-left': '-' + (config.width / 2) + 'px',
                    'margin-top': '-'+ ( config.height / 2) + 'px'
                });

                //estilos a la pantalla negra de fondo
                $( '.modal-over-screen' ).css( {
                        'display': 'none',
                        'position': 'fixed',
                        'top': '0',
                        'left':'0',
                        'width': '100%',
                        'height': '100%',
                        'z-index': '9999',
                        'background-color': 'rgba(0, 0, 0, 0.5)',
                        'color': '#FFF'
                    } );

                //estilos a el contenido que se le pasa
                $( '.content-modal-pqr' ).css({
                        'width': '100%',
                        'height': '100%'
                });

                $( '.titulo-modal-pqr' ).css({
                        'text-align': 'left',
                        'margin': '0px',
                        'padding': '0px',
                        'font-family': 'Open Sans',
                        'font-style': 'italic',
                        'font-weight': 'bold',
                        'font-size': '16px',
                        'color': '#E02229'
                });

                $( '.modal-over-screen' ).fadeIn();
                $( '.box-modal-pqr' ).fadeIn();

                this.closeModalWindow();

                // runs a callback after show
                if( typeof callback != 'undefined' ){
                    callback.call();
                }
            }

            /**
            * Close modal window
            *
            */
        ,   closeModalWindow: function(){

                var callback_remove = function(){ $(this).remove(); }

                $( document ).ready( function(){

                    $( 'body' ).delegate( '.close-modal-button', 'click', function( e ){

                        e.preventDefault();

                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove);
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);

                    });

                    $( 'body' ).delegate( '.modal-over-screen', 'click', function(e){

                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove);
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);
                    });
                });


                // Esc key press
                $( document ).keyup( function( e ){

                    var keyCode = e.which || e.keyCode;

                    if( keyCode == 27 ){
                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove );
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);
                    }
                });
            }

            /**
            * Close modal window
            *
            */
        ,   _closeModalWindow: function(){

                $( '.box-modal-pqr .body' ).html( '' );
                $( '.modal-over-screen' ).fadeOut();
                $( '.box-modal-pqr' ).fadeOut();
            }

            /**
            *
            *
            */
        ,   htmlEntities: function( str ) {
                return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
            }

            /**
            * Parse a json string to JS format
            *
            */
        ,   jsonToObject: function( text ){


                text = text.replace(/'/g, '"');

                var object = JSON.parse( text, function (key, value) {
                        var type;
                    if (value && typeof value === 'object') {
                        type = value.type;
                        if (typeof type === 'string' && typeof window[type] === 'function') {
                            return new (window[type])(value);
                        }
                    }
                    return value;
                });

                return object;
            }

            /**
            * Gets any elements from array in random and withot repeat
            *
            * @param { array } array of elements
            * @param { numeric } number of items to be get
            *
            *
            */
        ,   randomFrom: function ( array, n ) {
                var at = 0;
                var tmp, current, top = array.length;

                if(top) while(--top && at++ < n) {
                    current = Math.floor(Math.random() * (top - 1));
                    tmp = array[current];
                    array[current] = array[top];
                    array[top] = tmp;
                }

                return array.slice(-n);
            }

            /**
            * Customize some functions from Date
            *
            */
        ,   customizeDate: function(){

                Date.prototype.getHoursTwoDigits = function(){
                    var retval = this.getHours();
                    if (retval < 10){
                        return ("0" + retval.toString());
                    }else {
                        return retval.toString();
                    }
                }

                Date.prototype.getMinutesTwoDigits = function(){
                    var retval = this.getMinutes();
                    if (retval < 10){
                        return ("0" + retval.toString());
                    }else {
                        return retval.toString();
                    }
                }
            }

            /**
            * Redirect to an specific url or refresh the page
            * @param { string } the url to be redirect to
            *
            */
        ,   redirect: function( url ){
                if( url != undefined && url != '' && this.isUrl(url) ){
                    window.location = url;
                }else{
                    window.location.reload();
                }
            }

        /**
            * random array
            *
            * @param { Array } the number to be changed
            * @return { Array } the number with dots
            *
            */
        ,   shuffle: function(array){
              var j, temp;
              for(var i = array.length - 1; i > 0; i--){
                j = Math.floor(Math.random() * (i + 1));
                temp = array[i];
                array[i] = array[j];
                array[j] = temp;
              }
              return array;
            }

        /**
        * metodo rtrim como el del lenguaje php
        */
        , rtrim: function( str, filter ){

            if( str === null || str === undefined)
                return str;

            filter || ( filter = '\\s|\\&nbsp;' );

            var pattern = new RegExp('(' + filter + ')*$', 'g');
            return str.toString().replace(pattern, "");
        }

        /**
        * metodo ltrim como el del lenguaje php
        */
        , ltrim: function( str, filter ){

            if( str === null || str === undefined)
                return str;

            filter || ( filter = '\\s|\\&nbsp;' );

            var pattern = new RegExp('^(' + filter + ')*', 'g');
            return str.toString().replace(pattern, "");
        }

        /**
        * metodo trim como el del lenguaje php
        */
        , trim: function( str, filter ){

            filter || ( filter = '\\s|\\&nbsp;' );
            return this.ltrim( this.rtrim(str, filter), filter );
        }

        /**
        * validate the urls
        */
        , isUrl : function( str ){

            // var patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?/i;
            var patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+(\/(.)*)?(\?(.)*)?/i;

            return patt.test( str );
        }

        /**
        * extrac the urls
        */
        , pullUrl : function( str ){

            var patt = /((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi;

            var _return = patt.exec( str );

            if( ({}).toString.call(_return).slice(8,-1) === 'Array' )
                return _return[0];

            return _return;
        }

        /**
        * wrap url to a link element
        */
        , urlWrapLink : function( str ){

            var patt = /((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi;

            return str.replace( patt, '<a href="$&" target="_blank">$&</a>' );
        }

        /**
        *  Sets a loading spinner in a box
        * @param { selector } String|Object Selector jQuery
        * @param { text } String Message of alert
        */
        ,   setSpinner: function( selector, text ){
                text || (text = '');
                if ( !selector ) return;

                var $spinner = $(selector).find( '.wrapper-spinner' ).length ? $(selector).find( '.wrapper-spinner' ) : $('<div class="wrapper-spinner">');

                $spinner.html('<div class="inner-spinner"></div>');
                if( text.length ){
                    $spinner.find( '> .inner-spinner' ).prepend( '<p>'+ text +'</p>' );
                }

                // attach the spinner to the selector
                $spinner.appendTo( selector );

                $spinner.each(function(index, elm) {

                    var $parent = $(elm).parent();
                    var parentWidth = $parent.outerWidth(true);
                    var parentHeight = $parent.outerHeight(true);

                    $(elm).css({
                            'display': 'block',
                            'position': 'absolute',
                            'top': '0px',
                            'left': '0px',
                            'width': parentWidth,
                            'min-height': '30px',
                            'height': '100%',
                            'z-index': '1006'
                          }).find('.inner-spinner')
                              .css({
                                'display': 'block',
                                'position': 'absolute',
                                'top': '50%',
                                'left': '50%',
                                'margin-left': function (dim) {
                                    return '-'+ ( $(this).outerWidth(true) / 2 ) +'px';
                                },
                                'margin-top': function (dim) {
                                    return '-'+ ( $(this).outerHeight(true) / 2 ) +'px';
                                }
                              })
                            .end().parent()
                                  .css({
                                        'position': function (indx, pos) {

                                            var posUp = pos;
                                            if( posUp == 'static' ) posUp = 'relative';
                                            return posUp;
                                        },
                                        'min-height': function (dim) {
                                            return $(elm).css('min-height');
                                        }
                                  });
                });
            }

        /**
        * Removes the loading spinner and trigger a callback
        * @param { time } Integer timeout
        * @param { callback } Function
        * @param { wrap } String|Object wrapper jQuery element
        * @return { type } return description
        *
        */
        ,   removeSpinner: function( options ){

                options || (options = {});

                var defaults = {
                    'time': 0,
                    'callback': null,
                    'wrap': 'body',
                    'direct': false
                }, settings = {};

                settings = $.extend({}, defaults, options);

                var selector = (settings.direct && settings.wrap) ? '> .wrapper-spinner' : '.wrapper-spinner',
                    $selector = null;

                //Remove spinner of parent element if wrap is passed
                if( $.prototype.isPrototypeOf(settings.wrap) ){
                    $selector = settings.wrap.find( selector );

                }else if( settings.wrap ){
                    $selector = $( settings.wrap ).find( selector );
                }else{
                    $selector = $( selector );
                }

                setTimeout( function(){

                    $selector.remove();
                    if( ({}).toString.call(settings.callback).slice(8,-1) === 'Function' )
                        settings.callback.call();

                }, settings.time );

                return;
            }

        /**
        * convierte por el momento links de youtube a url embed
        * @param { String } url video
        * @return { String } url video embed
        */
        ,   convertVideoEmbed: function( urlVideo, type ) {
                urlVideo = this.trim(urlVideo);
                type || (type = 'default');
                var isVideo = false;

                if( !this.isUrl(urlVideo) ){
                    return '';
                }

                var patt = null;
                var convertVideo = {
                    'youtube' : function(type) {
                        patt = /watch\?v\=/gi;

                        switch( type.toLowerCase() ) {
                            case 'videoid':
                                patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}youtube\.com\/(watch\?v=|v\/|embed\/)/i;
                            break;

                            case 'watch':
                                patt = /(v\/|u\/\w\/|embed\/|\&v=)/gi;
                            break;

                            case 'embed':
                                patt || (patt = patt);
                            break;

                            default: patt = ''; break;
                        }

                        var typeEmbed = {
                            'embed': 'embed/',
                            'swfobject': 'v/',
                            'videoid': '',
                            'default': 'embed/',
                            'watch': 'watch?v='
                        };

                        urlVideo = urlVideo.replace( patt, typeEmbed[type] );
                    },
                    'youtu.be' : function (type) {
                        patt = /^http[s]?:\/\/youtu\.be\/([\w]+)/gi;

                        switch( type.toLowerCase() ) {
                            case 'videoid':
                                patt = /^(http[s]?:\/\/youtu\.be\/)/gi;
                            break;

                            case 'embed':
                                patt || (patt = patt);
                            break;

                            default: patt = ''; break;
                        }

                        var typeEmbed = {
                            'embed': 'https://www.youtube.com/embed/$1',
                            'swfobject': 'https://www.youtube.com/v/$1',
                            'videoid': '',
                            'default': 'https://www.youtube.com/embed/$1',
                            'watch': 'https://www.youtube.com/watch?v=$1'
                        };

                        urlVideo = urlVideo.replace( patt, typeEmbed[type] );
                    },
                    'vimeo' : function(type) {},
                    'default': function (type) { /*urlVideo = false;*/ }
                };

                $.each(convertVideo, function(index, value) {

                    if( urlVideo.search(index) !== -1 ){
                        convertVideo[index](type);
                        isVideo = true;
                    }
                });

                if( !isVideo ){
                    convertVideo['default'](type);
                }

                return urlVideo;
            }
        /**
        * formatear fecha a lenguaje humano
        * @param { Object | String } date
        * @return { String } date formate
        *
        */
        ,   formatDateSpanish: function( fecha, mark ){

                // var reg = /^\d{4}\-\d{2}\-\d{2}\s\d{2}\:\d{2}:\d{2}$/;
                //  reg.test( fecha );

                if( typeof mark == 'undefined' )
                    mark = false;

                var dayNames = [
                    "Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"
                ],
                monthNames = [
                    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
                ]

                if( ! fecha instanceof Date )
                    return false;

                var curr_date = fecha.getDate();
                var curr_month = fecha.getMonth();
                var curr_year = fecha.getFullYear();

                var strReturn = monthNames[ curr_month ]+' '+curr_date+' de '+curr_year;

                if( mark ){

                    var date_day = curr_date,
                        date_month = curr_month+1,
                        date_year = curr_year;

                    if( date_day.length == 1 )
                        date_day = '0'+date_day;

                    if( date_month.length == 1 )
                        date_month = '0'+date_month;

                    strReturn = date_year+'-'+date_month+'-'+date_day;
                }

                return strReturn;
            }

        /**
        * Build URI with route and base url
        */
        ,   urlFull: function ( route ){

            if( !this.isUrl(document.url) || this.isUrl(route)  )
                return route;

            route || (route = '');
            var patt = /^\//;
            patt.test(route) || (route = '/'+route);

            return document.url + route;
        }

         /**
        * Build URI with route and base url
        */
        ,   urlPlatform: function ( route ){

            if( !this.isUrl(document.url) || this.isUrl(route)  )
                return route;

            route || (route = '');
            var patt = /^\//;
            patt.test(route) || (route = '/'+route);

            return document.platform + route;
        }

        /**
        * Show Alert box
        * @param Object options
        */
        ,   showAlertBox: function ( options ) {

                options || (options = {});

                var defaults = {
                    'title': false,
                    'text': '',
                    'wrapper': 'body',
                    'type': '',
                    'close': true,
                    'closeTime': 0,
                    'speedOpen': 'slow',
                    'speedClose': 'slow'
                }, settings = {};

                settings = $.extend({}, defaults, options);

                new PNotify({
                    title: settings.title,
                    text: settings.text,
                    type: settings.type,
                    hide: settings.close,
                    styling: 'bootstrap3',
                    onShow: function (e, notice) {
                        setTimeout(notice.remove, settings.closeTime);
                    }
                });
        }

        /**
        * Anchor with animation
        * @param Object options
        */
        ,   anchorJumpTo: function ( options ) {

                options || (options = {});

                var defaults = {
                    'parentDelegate': 'body',
                    'anchorLink': '',
                    'duration': 500,
                    'easing': 'swing',
                    'complete': null,
                    'gutter': 0
                }, settings = {};

                settings = $.extend({}, defaults, options);
                var $parentDeleg = '';

                if( $.prototype.isPrototypeOf(settings.parentDelegate) ){
                    $parentDeleg = settings.parentDelegate;
                }else{
                    $parentDeleg = $( settings.parentDelegate );
                }

                $parentDeleg.on('click', settings.anchorLink, function(event) {
                    event.preventDefault();
                    // event.stopPropagation();
                    $target = $( $(this).attr("href") );

                    if (navigator.userAgent.match(/(iPod|iPhone|iPad|Android)/)) {
                        window.scrollTo(0, $target.offset().top + settings.gutter) // first value for left offset, second value for top offset
                    }else{

                        $("html, body").animate({
                            scrollTop: ( $target.offset().top + settings.gutter ) + "px"
                        }, {
                            duration: settings.duration,
                            easing: settings.easing,
                            complete: settings.complete
                        });
                    }
                });
        }

        /**
        * Parse String True or false to Boolean value
        * @param String str
        */
        ,   strToBool: function (str) {

            return (/^(true|1)$/i).test( str.toString() );
        }

        /**
        * Removes html tags
        * @param String str
        */
        ,   stripTags: function (str, tags) {

            tags || (tags = 'a-z0-9');
            if( str === null || str === undefined)
                return str;

            // var pattern = /(<\?[a-z]*(\s[^>]*)?\?(>|$)|<!\[[a-z]*\[|\]\]>|<!DOCTYPE[^>]*?(>|$)|<\!\-\-[\s\S]*?(\-\->|$)|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi;

            var pattern = new RegExp('(<\\?['+tags+']*(\\s[^>]*)?\\?(>|$)|<!\\[['+tags+']*\\[|\\]\\]>|<!DOCTYPE[^>]*?(>|$)|<\\!\\-\\-[\\s\\S]*?(\\-\\->|$)|<['+tags+'\\?\\!\\/](['+tags+'\\_\\:\\.])*(\\s[^>]*)?(>|$))', 'gi');

            return str.replace(pattern, "");
        }

        /**
        * Removes html tags
        * @param String str
        */
        ,   strToNickname: function (str, prefix) {
            prefix || (prefix = '@');

            return prefix + str;
        }

        /**
        * link show more
        * @param Object options
        */
        ,   showMore: function ( options ) {

            options || (options = {});

            var defaults = {
                'parentDelegate': document,
                'container': '.container-more',
                'maxlen': 150,
                'toggle': false

            }, settings = {};

            settings = $.extend({}, defaults, options);
            var $container = '',
                $parentDeleg = '',
                $wrapperMore = '',
                fullContent = '',
                trunk = '';

            if( $.prototype.isPrototypeOf(settings.container) ){
                $container = settings.container;
            }else{
                $container = $( settings.container );
            }

            if( $container.find( '.wrapper-more' ).length ) return;

            $container.wrapInner('<div class="wrapper-more"></div>');
            $wrapperMore = $container.find( '.wrapper-more' );

            var $moreLink = $('<a href="#" class="link-more">').text('Ver más');
            var $lessLink = $('<a href="#" class="link-less">').text('Ver menos');

            $moreLink.appendTo( $container );
            $lessLink.appendTo( $container );

            fullContent  = $wrapperMore.html();

            if( $wrapperMore.text().length > settings.maxlen ){

                trunk = $wrapperMore.text().slice(0, settings.maxlen) + "...";
                $wrapperMore.text( trunk );
            }

            $moreLink.click(function (event) {
                event.stopPropagation();
                event.preventDefault();
                $wrapperMore.html( fullContent );
                $moreLink.hide();
                $lessLink.show();
            });

            $lessLink.click(function (event) {
                event.stopPropagation();
                event.preventDefault();
                $wrapperMore.text( trunk );
                $moreLink.show();
                $lessLink.hide();
            });

            if ( $wrapperMore.text().length < settings.maxlen ) {

                $moreLink.hide();
                $lessLink.hide();
                return;
            }

            $moreLink.show();
            $lessLink.hide();
        }
        /**
        * link show more
        * @param Object options
        */
        ,   getCsrf: function () {

            var csrf = {};

            return csrf = {
                getCookie: function (name) {
                    var cookieValue = null;
                    if (document.cookie && document.cookie != '') {
                        var cookies = document.cookie.split(';');
                        for (var i = 0; i < cookies.length; i++) {
                            var cookie = jQuery.trim(cookies[i]);
                            // Does this cookie string begin with the name we want?
                            if (cookie.substring(0, name.length + 1) == (name + '=')) {
                                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                                break;
                            }
                        }
                    }
                    return cookieValue;
                },
                sameOrigin: function (url) {
                    // url could be relative or scheme relative or absolute
                    var host = document.location.host; // host + port
                    var protocol = document.location.protocol;
                    var sr_origin = '//' + host;
                    var origin = protocol + sr_origin;
                    // Allow absolute or scheme relative URLs to same origin
                    return (url == origin || url.slice(0, origin.length + 1) == origin + '/') ||
                        (url == sr_origin || url.slice(0, sr_origin.length + 1) == sr_origin + '/') ||
                        // or any other URL that isn't scheme relative or absolute i.e relative.
                        !(/^(\/\/|http:|https:).*/.test(url));
                },
                safeMethod: function(method) {
                    return (/^(GET|HEAD|OPTIONS|TRACE)$/.test(method));
                }
            };
        }

        /**
        * Check session app
        * @param { redirect } the boolean to action redirect
        */
        ,   checkSession: function (redirect) {
            redirect = redirect === undefined ? true : redirect;
            var login_tp = $('meta[name="login-tp"]').attr('content');

            if(parseInt(login_tp) === 1){
                return true;
            }

            if(redirect === true){
                this.redirect();
            }
            return false;
        }

        /**
        * get platform stata
        * @param String state
        */
        ,   getState: function( state ) {

            switch (state) {
                case 'progress': return 1;
                case 'review': return 2;
                case 'cancelled': return 3;
                case 'live': return 4;
                case 'correction': return 5;
                case 'confirm': return 6;
                case 'confirmed': return 7;
                case 'active': return 8;
                case 'inactive': return 9;
                case 'feedback': return 10;
                case 'complete': return 11;
                case 'qualified': return 12;
                case 'removed': return 13;
                case 'pending': return 14;
                case 'evaluated': return 15;
                case 'closed': return 16;
                default: return 'Not state identified';
            }
        }

        /**
        * get platform stata
        * @param String orientation
        */
        ,   getOrientation: function( orientation ) {

            switch (orientation) {
                case 'internal': return 1;
                case 'external': return 2;
                default: return 'Not orientation identified';
            }
        }

        /**
        * get param (Default values)
        */
        ,   dv: function(  ) {

            return {
                'avatar': 'http://static.tuproyecto.com/images/svg/no-user-image.svg'
            }
        }

        /**
        * reload social buttons share
        */
        ,   renderSocialBtns: function () {
            // Render twitter button share
            if( window.twttr && window.twttr.widgets ){
                window.twttr.widgets.load();
            }
            // Render facebook button share
            if( window.FB && window.FB.XFBML ){
                window.FB.XFBML.parse();
            }
            // Render linkedin button share
            if( window.IN && typeof(window.IN.parse) == 'function' ){
                window.IN.parse();
            }
        }

        /**
        * set max length in a string
        * @param String str
        * @param Number maxlength
        */
        ,   maxLen: function (str, maxlength, strCont) {

            if ( ({}).toString.call(str).slice(8,-1) !== 'String' )
                return false

            maxlength || (maxlength = str.length);
            strCont || (strCont = '...');

            var strTrunk = str.slice(0, maxlength);

            if( str.length != strTrunk.length ) {
                strTrunk += '...';
            }

            return strTrunk;
        }

        /**
        * validate type file of attached
        * @param Numeric cod_type_attached
        */
        ,   codInDoc: function (cod_type_attached) {

            var inDoc = _.findIndex(window._tp.inDocs, function (value, index, list) {

                var typeFile = _.findKey(window._tp.getTypeAttached, function (v, k, o) {
                    return v == cod_type_attached;
                });

                return typeFile == value;
            });

            return inDoc;
        }

        /**
        * Format time
        * @param Numeric timeInSeconds
        */
        ,   formatTime: function (timeInSeconds) {

            var sec_numb = parseInt(timeInSeconds);
            var hours = Math.floor(sec_numb / 3600);
            var minutes = Math.floor((sec_numb - (hours * 3600)) / 60) + hours * 60;
            var seconds = sec_numb - (hours * 3600) - (minutes * 60);

            if (seconds < 10) { seconds = "0" + seconds; }
            return minutes + ':' + seconds;
        }

        /**
        * get cookies
        * @param String name
        */
        ,   getCookie: function (name) {
            var cookieValue = null;

            if (document.cookie && document.cookie != '') {
                var cookies = document.cookie.split(';');
                for (var i = 0; i < cookies.length; i++) {
                    var cookie = jQuery.trim(cookies[i]);
                    // Does this cookie string begin with the name we want?
                    if (cookie.substring(0, name.length + 1) == (name + '=')) {
                        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                        break;
                    }
                }
            }
            return cookieValue;
        }

        /**
        * get cookies as object
        * @param String name
        */
        ,   parseCookies: function (cookies) {
            cookies || (cookies = document.cookie);

            var list = {};

            cookies && cookies.split(';').forEach(function( cookie ) {
                var parts = cookie.split('=');
                list[parts.shift().trim()] = decodeURI(parts.join('='));
            });

            return list;
        }

        /**
        * Display the DataTables interface in Spanish
        */
        ,   dataTableES: function (){
            return {
                "sProcessing":     "<div class=\"overlay\"><i class=\"fa fa-refresh fa-spin\"></i></div>",
                "sLengthMenu":     "Mostrar _MENU_ registros",
                "sZeroRecords":    "No se encontraron resultados",
                "sEmptyTable":     "Ningún dato disponible en esta tabla",
                "sInfo":           "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                "sInfoEmpty":      "Mostrando registros del 0 al 0 de un total de 0 registros",
                "sInfoFiltered":   "(filtrado de un total de _MAX_ registros)",
                "sInfoPostFix":    "",
                "sSearch":         "Buscar:",
                "sUrl":            "",
                "sInfoThousands":  ",",
                "sLoadingRecords": "Cargando...",
                "oPaginate": {
                    "sFirst":    "Primero",
                    "sLast":     "Último",
                    "sNext":     "Siguiente",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending":  ": Activar para ordenar la columna de manera ascendente",
                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                }
            }
        }
        /**
        * alert dialog
        * @param options Object
        */
        ,   alertDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: ''
            };
            var settings = $.extend({}, defaults, options);

            new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-info-sign',
                hide: false,
                type: 'info',
                confirm: {
                    confirm: true,
                    buttons: [{
                        text: 'Ok',
                        addClass: 'btn-default',
                        click: function(notice) {
                            notice.remove();
                        }
                    },
                    null]
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}
            });
        }

        /**
        * confirm dialog
        * @param options Object
        */
        ,   confirmDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: '',
                onConfirm: function () {},
                onCancel: function () {}
            };
            var settings = $.extend({}, defaults, options);

            (new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-question-sign',
                hide: false,
                type: 'info',
                confirm: {
                    confirm: true
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}

            })).get().on('pnotify.confirm', function(notice) {
                settings.onConfirm.call(null, notice, true);
            }).on('pnotify.cancel', function(notice) {
                settings.onCancel.call(null, notice, false);
            });
        }

        /**
        * prompt dialog
        * @param options Object
        */
        ,   promptDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: '',
                prompt_default: '',
                onConfirm: function () {},
                onCancel: function () {}
            };
            var settings = $.extend({}, defaults, options);

            (new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-question-sign',
                hide: false,
                type: 'info',
                confirm: {
                    prompt: true,
                    prompt_default: settings.prompt_default
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}

            })).get().on('pnotify.confirm', function(e, notice, val) {
                settings.onConfirm.call(null, notice, val)
            }).on('pnotify.cancel', function(e, notice) {
                settings.onCancel.call(null, notice);
            });
        }
    };

    return Misc;

}));

(function () {

    var laroute = (function () {

        var routes = {

            absolute: false,
            rootUrl: 'http://localhost',
            routes : [{"host":null,"methods":["POST"],"uri":"auth\/login","name":"auth.login","action":"App\Http\Controllers\Auth\AuthController@postLogin"},{"host":null,"methods":["GET","HEAD"],"uri":"auth\/logout","name":"auth.logout","action":"App\Http\Controllers\Auth\AuthController@getLogout"},{"host":null,"methods":["GET","HEAD"],"uri":"auth\/login","name":"login","action":"App\Http\Controllers\Auth\AuthController@getLogin"},{"host":null,"methods":["GET","HEAD"],"uri":"\/","name":"dashboard","action":"App\Http\Controllers\Auth\AuthController@dashboard"},{"host":null,"methods":["GET","HEAD"],"uri":"valid","name":"usuario.valid.email","action":"App\Http\Controllers\UsuarioController@verifyEmail"},{"host":null,"methods":["GET","HEAD"],"uri":"menu","name":"menu.index","action":"App\Http\Controllers\MenuController@index"},{"host":null,"methods":["DELETE"],"uri":"menu\/{menu}","name":"menu.destroy","action":"App\Http\Controllers\MenuController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/exportar\/excel","name":"usuario.exportar.excel","action":"App\Http\Controllers\UsuarioController@excel"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/rol","name":"usuario.rol.index","action":"App\Http\Controllers\RolUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"usuario\/rol","name":"usuario.rol.store","action":"App\Http\Controllers\RolUsuarioController@store"},{"host":null,"methods":["DELETE"],"uri":"usuario\/rol\/{rol}","name":"usuario.rol.destroy","action":"App\Http\Controllers\RolUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario","name":"usuario.index","action":"App\Http\Controllers\UsuarioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/{usuario}","name":"usuario.show","action":"App\Http\Controllers\UsuarioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/usuario","name":"rol.usuario.index","action":"App\Http\Controllers\UsuarioRolController@index"},{"host":null,"methods":["POST"],"uri":"rol\/usuario","name":"rol.usuario.store","action":"App\Http\Controllers\UsuarioRolController@store"},{"host":null,"methods":["DELETE"],"uri":"rol\/usuario\/{usuario}","name":"rol.usuario.destroy","action":"App\Http\Controllers\UsuarioRolController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"rol","name":"rol.index","action":"App\Http\Controllers\RolController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/create","name":"rol.create","action":"App\Http\Controllers\RolController@create"},{"host":null,"methods":["POST"],"uri":"rol","name":"rol.store","action":"App\Http\Controllers\RolController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}","name":"rol.show","action":"App\Http\Controllers\RolController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}\/edit","name":"rol.edit","action":"App\Http\Controllers\RolController@edit"},{"host":null,"methods":["PUT"],"uri":"rol\/{rol}","name":"rol.update","action":"App\Http\Controllers\RolController@update"},{"host":null,"methods":["PATCH"],"uri":"rol\/{rol}","name":null,"action":"App\Http\Controllers\RolController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/exportar\/{register}","name":"documentador.exportar","action":"App\Http\Controllers\DocumentadorController@exportar"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase\/orden","name":"convocatoria.fase.orden","action":"App\Http\Controllers\FaseController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador","name":"convocatoria.fase.documentador.index","action":"App\Http\Controllers\DocumentadorController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.show","action":"App\Http\Controllers\DocumentadorController@show"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.update","action":"App\Http\Controllers\DocumentadorController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":null,"action":"App\Http\Controllers\DocumentadorController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso","name":"convocatoria.fase.compromiso.index","action":"App\Http\Controllers\CartaCompromisoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.show","action":"App\Http\Controllers\CartaCompromisoController@show"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.update","action":"App\Http\Controllers\CartaCompromisoController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":null,"action":"App\Http\Controllers\CartaCompromisoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase","name":"convocatoria.fase.index","action":"App\Http\Controllers\FaseController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase","name":"convocatoria.fase.store","action":"App\Http\Controllers\FaseController@store"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/fase\/{fase}","name":"convocatoria.fase.update","action":"App\Http\Controllers\FaseController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/fase\/{fase}","name":null,"action":"App\Http\Controllers\FaseController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/usuario","name":"convocatoria.usuario.index","action":"App\Http\Controllers\FaseUsuarioController@index"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/usuario\/{usuario}","name":"convocatoria.usuario.update","action":"App\Http\Controllers\FaseUsuarioController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/usuario\/{usuario}","name":null,"action":"App\Http\Controllers\FaseUsuarioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/reporte","name":"convocatoria.reporte.index","action":"App\Http\Controllers\ConvocatoriaReporteController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/reporte","name":"convocatoria.reporte.store","action":"App\Http\Controllers\ConvocatoriaReporteController@store"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/reporte\/{reporte}","name":"convocatoria.reporte.update","action":"App\Http\Controllers\ConvocatoriaReporteController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/reporte\/{reporte}","name":null,"action":"App\Http\Controllers\ConvocatoriaReporteController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria","name":"convocatoria.index","action":"App\Http\Controllers\ConvocatoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/create","name":"convocatoria.create","action":"App\Http\Controllers\ConvocatoriaController@create"},{"host":null,"methods":["POST"],"uri":"convocatoria","name":"convocatoria.store","action":"App\Http\Controllers\ConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatoria}","name":"convocatoria.show","action":"App\Http\Controllers\ConvocatoriaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatoria}\/edit","name":"convocatoria.edit","action":"App\Http\Controllers\ConvocatoriaController@edit"},{"host":null,"methods":["PUT"],"uri":"convocatoria\/{convocatoria}","name":"convocatoria.update","action":"App\Http\Controllers\ConvocatoriaController@update"},{"host":null,"methods":["PATCH"],"uri":"convocatoria\/{convocatoria}","name":null,"action":"App\Http\Controllers\ConvocatoriaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion\/exportar","name":"evaluacion.asignacion.exportar","action":"App\Http\Controllers\AsignacionJuradoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/emprendimiento","name":"evaluacion.emprendimiento","action":"App\Http\Controllers\EvaluacionEmprendimientoController@evaluations"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion","name":"evaluacion.asignacion.index","action":"App\Http\Controllers\AsignacionJuradoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion\/{asignacion}","name":"evaluacion.asignacion.show","action":"App\Http\Controllers\AsignacionJuradoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion","name":"evaluacion.index","action":"App\Http\Controllers\EvaluacionEmprendimientoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/{evaluacion}","name":"evaluacion.show","action":"App\Http\Controllers\EvaluacionEmprendimientoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"encuesta","name":"encuesta.index","action":"App\Http\Controllers\EncuestaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"encuesta\/{encuesta}","name":"encuesta.show","action":"App\Http\Controllers\EncuestaController@show"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido\/orden","name":"curso.tema.contenido.orden","action":"App\Http\Controllers\ContenidoCursoController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.index","action":"App\Http\Controllers\ContenidoCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.store","action":"App\Http\Controllers\ContenidoCursoController@store"},{"host":null,"methods":["PUT"],"uri":"curso\/tema\/contenido\/{contenido}","name":"curso.tema.contenido.update","action":"App\Http\Controllers\ContenidoCursoController@update"},{"host":null,"methods":["PATCH"],"uri":"curso\/tema\/contenido\/{contenido}","name":null,"action":"App\Http\Controllers\ContenidoCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema","name":"curso.tema.index","action":"App\Http\Controllers\TemaCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema","name":"curso.tema.store","action":"App\Http\Controllers\TemaCursoController@store"},{"host":null,"methods":["PUT"],"uri":"curso\/tema\/{tema}","name":"curso.tema.update","action":"App\Http\Controllers\TemaCursoController@update"},{"host":null,"methods":["PATCH"],"uri":"curso\/tema\/{tema}","name":null,"action":"App\Http\Controllers\TemaCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso","name":"curso.index","action":"App\Http\Controllers\CursoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/create","name":"curso.create","action":"App\Http\Controllers\CursoController@create"},{"host":null,"methods":["POST"],"uri":"curso","name":"curso.store","action":"App\Http\Controllers\CursoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}","name":"curso.show","action":"App\Http\Controllers\CursoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}\/edit","name":"curso.edit","action":"App\Http\Controllers\CursoController@edit"},{"host":null,"methods":["PUT"],"uri":"curso\/{curso}","name":"curso.update","action":"App\Http\Controllers\CursoController@update"},{"host":null,"methods":["PATCH"],"uri":"curso\/{curso}","name":null,"action":"App\Http\Controllers\CursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"categoriaproducto","name":"categoriaproducto.index","action":"App\Http\Controllers\CategoriaProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"resultadoevaluacion","name":"resultadoevaluacion.index","action":"App\Http\Controllers\ResultadoEvaluacionController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido","name":"contenido.index","action":"App\Http\Controllers\ContenidoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/create","name":"contenido.create","action":"App\Http\Controllers\ContenidoController@create"},{"host":null,"methods":["POST"],"uri":"contenido","name":"contenido.store","action":"App\Http\Controllers\ContenidoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}","name":"contenido.show","action":"App\Http\Controllers\ContenidoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}\/edit","name":"contenido.edit","action":"App\Http\Controllers\ContenidoController@edit"},{"host":null,"methods":["PUT"],"uri":"contenido\/{contenido}","name":"contenido.update","action":"App\Http\Controllers\ContenidoController@update"},{"host":null,"methods":["PATCH"],"uri":"contenido\/{contenido}","name":null,"action":"App\Http\Controllers\ContenidoController@update"},{"host":null,"methods":["POST"],"uri":"file\/temp","name":"file.temp","action":"App\Http\Controllers\FileController@temp"},{"host":null,"methods":["POST"],"uri":"file\/crop","name":"file.crop","action":"App\Http\Controllers\FileController@crop"},{"host":null,"methods":["POST"],"uri":"file\/upload","name":"file.upload","action":"App\Http\Controllers\FileController@upload"},{"host":null,"methods":["GET","HEAD"],"uri":"adjunto\/documentador","name":"adjunto.documentador.index","action":"App\Http\Controllers\AdjuntoDocumentadorController@index"},{"host":null,"methods":["POST"],"uri":"adjunto\/documentador","name":"adjunto.documentador.store","action":"App\Http\Controllers\AdjuntoDocumentadorController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/exportar\/{acuerdo}","name":"transacciones.acuerdo.exportar","action":"App\Http\Controllers\AcuerdoCompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.index","action":"App\Http\Controllers\ActividadAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.store","action":"App\Http\Controllers\ActividadAcuerdoController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.update","action":"App\Http\Controllers\ActividadAcuerdoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":null,"action":"App\Http\Controllers\ActividadAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.destroy","action":"App\Http\Controllers\ActividadAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.index","action":"App\Http\Controllers\EntregableAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.store","action":"App\Http\Controllers\EntregableAcuerdoController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.update","action":"App\Http\Controllers\EntregableAcuerdoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":null,"action":"App\Http\Controllers\EntregableAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.destroy","action":"App\Http\Controllers\EntregableAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.index","action":"App\Http\Controllers\UsuarioAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.store","action":"App\Http\Controllers\UsuarioAcuerdoController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":"marketplace.transacciones.acuerdo.usuario.update","action":"App\Http\Controllers\UsuarioAcuerdoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":null,"action":"App\Http\Controllers\UsuarioAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":"marketplace.transacciones.acuerdo.usuario.destroy","action":"App\Http\Controllers\UsuarioAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.index","action":"App\Http\Controllers\UsuarioEmpresarioController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.store","action":"App\Http\Controllers\UsuarioEmpresarioController@store"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.update","action":"App\Http\Controllers\UsuarioEmpresarioController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":null,"action":"App\Http\Controllers\UsuarioEmpresarioController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.destroy","action":"App\Http\Controllers\UsuarioEmpresarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.index","action":"App\Http\Controllers\DiscusionAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.store","action":"App\Http\Controllers\DiscusionAcuerdoController@store"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/discusion\/{discusion}","name":"marketplace.transacciones.discusion.destroy","action":"App\Http\Controllers\DiscusionAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.index","action":"App\Http\Controllers\AcuerdoCompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.store","action":"App\Http\Controllers\AcuerdoCompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.show","action":"App\Http\Controllers\AcuerdoCompraController@show"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.update","action":"App\Http\Controllers\AcuerdoCompraController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":null,"action":"App\Http\Controllers\AcuerdoCompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion","name":"marketplace.transacciones.evaluacion.index","action":"App\Http\Controllers\EvaluacionCompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.show","action":"App\Http\Controllers\EvaluacionCompraController@show"},{"host":null,"methods":["PUT"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.update","action":"App\Http\Controllers\EvaluacionCompraController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":null,"action":"App\Http\Controllers\EvaluacionCompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/exportar","name":"marketplace.transacciones.exportar","action":"App\Http\Controllers\CompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones","name":"marketplace.transacciones.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra","name":"marketplace.compra.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/compra","name":"marketplace.compra.store","action":"App\Http\Controllers\CompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra\/{compra}","name":"marketplace.compra.show","action":"App\Http\Controllers\CompraController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/exportar","name":"marketplace.exportar","action":"App\Http\Controllers\ProductoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers","name":"marketplace.vouchers.index","action":"App\Http\Controllers\DetalleVoucherController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers\/{vouchers}","name":"marketplace.vouchers.show","action":"App\Http\Controllers\DetalleVoucherController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.index","action":"App\Http\Controllers\AsignacionMarketplaceController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.store","action":"App\Http\Controllers\AsignacionMarketplaceController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones\/{asignaciones}","name":"marketplace.asignaciones.show","action":"App\Http\Controllers\AsignacionMarketplaceController@show"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/asignaciones\/{asignaciones}","name":"marketplace.asignaciones.destroy","action":"App\Http\Controllers\AsignacionMarketplaceController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace","name":"marketplace.index","action":"App\Http\Controllers\ProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/{marketplace}","name":"marketplace.show","action":"App\Http\Controllers\ProductoController@show"},{"host":null,"methods":["PUT"],"uri":"marketplace\/{marketplace}","name":"marketplace.update","action":"App\Http\Controllers\ProductoController@update"},{"host":null,"methods":["PATCH"],"uri":"marketplace\/{marketplace}","name":null,"action":"App\Http\Controllers\ProductoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"asignacion","name":"asignacion.index","action":"App\Http\Controllers\AsignacionController@index"},{"host":null,"methods":["POST"],"uri":"asignacion","name":"asignacion.store","action":"App\Http\Controllers\AsignacionController@store"},{"host":null,"methods":["PUT"],"uri":"asignacion\/{asignacion}","name":"asignacion.update","action":"App\Http\Controllers\AsignacionController@update"},{"host":null,"methods":["PATCH"],"uri":"asignacion\/{asignacion}","name":null,"action":"App\Http\Controllers\AsignacionController@update"},{"host":null,"methods":["DELETE"],"uri":"asignacion\/{asignacion}","name":"asignacion.destroy","action":"App\Http\Controllers\AsignacionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"discusion\/comentario","name":"discusion.comentario.index","action":"App\Http\Controllers\ComentarioDiscusionController@index"},{"host":null,"methods":["POST"],"uri":"discusion\/comentario","name":"discusion.comentario.store","action":"App\Http\Controllers\ComentarioDiscusionController@store"},{"host":null,"methods":["DELETE"],"uri":"discusion\/comentario\/{comentario}","name":"discusion.comentario.destroy","action":"App\Http\Controllers\ComentarioDiscusionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"voucher","name":"voucher.index","action":"App\Http\Controllers\VoucherController@index"},{"host":null,"methods":["POST"],"uri":"voucher","name":"voucher.store","action":"App\Http\Controllers\VoucherController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.index","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.store","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.index","action":"App\Http\Controllers\Reportes\MonitoreoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.store","action":"App\Http\Controllers\Reportes\MonitoreoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.index","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.store","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/votos","name":"reportes.votos.index","action":"App\Http\Controllers\Reportes\VotoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/votos","name":"reportes.votos.store","action":"App\Http\Controllers\Reportes\VotoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"ciudades","name":"ciudades.index","action":"App\Http\Controllers\CiudadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"privacidad","name":"privacidad.index","action":"App\Http\Controllers\PrivacidadContenidoController@index"}],
            prefix: '',

            route : function (name, parameters, route) {
                route = route || this.getByName(name);

                if ( ! route ) {
                    return undefined;
                }

                return this.toRoute(route, parameters);
            },

            url: function (url, parameters) {
                parameters = parameters || [];

                var uri = url + '/' + parameters.join('/');

                return this.getCorrectUrl(uri);
            },

            toRoute : function (route, parameters) {
                var uri = this.replaceNamedParameters(route.uri, parameters);
                var qs  = this.getRouteQueryString(parameters);

                if (this.absolute && this.isOtherHost(route)){
                    return "//" + route.host + "/" + uri + qs;
                }

                return this.getCorrectUrl(uri + qs);
            },

            isOtherHost: function (route){
                return route.host && route.host != window.location.hostname;
            },

            replaceNamedParameters : function (uri, parameters) {
                uri = uri.replace(/\{(.*?)\??\}/g, function(match, key) {
                    if (parameters.hasOwnProperty(key)) {
                        var value = parameters[key];
                        delete parameters[key];
                        return value;
                    } else {
                        return match;
                    }
                });

                // Strip out any optional parameters that were not given
                uri = uri.replace(/\/\{.*?\?\}/g, '');

                return uri;
            },

            getRouteQueryString : function (parameters) {
                var qs = [];
                for (var key in parameters) {
                    if (parameters.hasOwnProperty(key)) {
                        qs.push(key + '=' + parameters[key]);
                    }
                }

                if (qs.length < 1) {
                    return '';
                }

                return '?' + qs.join('&');
            },

            getByName : function (name) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].name === name) {
                        return this.routes[key];
                    }
                }
            },

            getByAction : function(action) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].action === action) {
                        return this.routes[key];
                    }
                }
            },

            getCorrectUrl: function (uri) {
                var url = this.prefix + '/' + uri.replace(/^\/?/, '');

                if ( ! this.absolute) {
                    return url;
                }

                return this.rootUrl.replace('/\/?$/', '') + url;
            }
        };

        var getLinkAttributes = function(attributes) {
            if ( ! attributes) {
                return '';
            }

            var attrs = [];
            for (var key in attributes) {
                if (attributes.hasOwnProperty(key)) {
                    attrs.push(key + '="' + attributes[key] + '"');
                }
            }

            return attrs.join(' ');
        };

        var getHtmlLink = function (url, title, attributes) {
            title      = title || url;
            attributes = getLinkAttributes(attributes);

            return '<a href="' + url + '" ' + attributes + '>' + title + '</a>';
        };

        return {
            // Generate a url for a given controller action.
            // Route.action('HomeController@getIndex', [params = {}])
            action : function (name, parameters) {
                parameters = parameters || {};

                return routes.route(name, parameters, routes.getByAction(name));
            },

            // Generate a url for a given named route.
            // Route.route('routeName', [params = {}])
            route : function (route, parameters) {
                parameters = parameters || {};

                return routes.route(route, parameters);
            },

            // Generate a fully qualified URL to the given path.
            // Route.route('url', [params = {}])
            url : function (route, parameters) {
                parameters = parameters || {};

                return routes.url(route, parameters);
            },

            // Generate a html link to the given url.
            // Route.link_to('foo/bar', [title = url], [attributes = {}])
            link_to : function (url, title, attributes) {
                url = this.url(url);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given route.
            // Route.link_to_route('route.name', [title=url], [parameters = {}], [attributes = {}])
            link_to_route : function (route, title, parameters, attributes) {
                var url = this.route(route, parameters);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given controller action.
            // Route.link_to_action('HomeController@getIndex', [title=url], [parameters = {}], [attributes = {}])
            link_to_action : function(action, title, parameters, attributes) {
                var url = this.action(action, parameters);

                return getHtmlLink(url, title, attributes);
            }

        };

    }).call(this);

    /**
     * Expose the class either via AMD, CommonJS or the global object
     */
    if (typeof define === 'function' && define.amd) {
        define(function () {
            return laroute;
        });
    }
    else if (typeof module === 'object' && module.exports){
        module.exports = laroute;
    }
    else {
        window.Route = laroute;
    }

}).call(this);



// parameterization file
// --------------------

(function () {

	var _tp = (function () {

		return {
		    getState: {
		        'progress': 1,
		        'review': 2,
		        'cancelled': 3,
		        'live': 4,
		        'correction': 5,
		        'confirm': 6,
		        'confirmed': 7,
		        'active': 8,
		        'inactive': 9,
		        'feedback': 10,
		        'complete': 11,
		        'qualified': 12,
		        'removed': 13,
		        'pending': 14,
		        'evaluated': 15,
		        'closed': 16
		    },

			typeEvent: {
		        'mentoring': 1,
		        'call': 2,
		        'meeting': 3
			},

		    thumbs: {
		        'avatar': function () {
		            return 'http://static.tuproyecto.com/images/svg/no-user-image.svg';
		        },
		        'global': function () {
		            return 'http://static.tuproyecto.com/images/svg/no-image.svg';
		        }
		    },

		    product: {
		        'class' : {
		            'product': 1,
		            'reward': 2
		        }
		    },

		    getClassEntrepreneurship: {
		        'idea': 1,
		        'entrepreneurship': 2,
		        'group': 3,
		        'company': 4,
		        'grouptwo': 5
		    },

			getTypeCourseContent: {
				'attachment': 1,
				'article': 2,
				'evaluation': 3,
				'homework': 4
			},

		    getTypeAttachment: {
		        'pdf': 1,
		        'youtube': 2,
		        'flash': 3,
		        'vimeo': 4,
		        'html': 5
		    },


		    typePart: {
		        'seller': 1,
		        'purchaser': 2
		    },

		    typeUser: {
		        'person': 1,
		        'entity': 2
		    },

		    typeProgram: {
		        'internal': 1,
		        'external': 2
		    },

            courseOrientation: {
		        'internal': 1,
		        'external': 2
		    },

			typePrivacy: {
				'private': 1,
				'public': 2,
                'hidden': 3
			},

		    orientationProgram: {
		        'entity': 1,
		        'user': 2
		    },

		    getOrientationSpace: {
		        'user': 1,
		        'project': 2
		    },

		    inDocs: [
		        'pdf',
		        'doc',
		        'docx',
		        'xls',
		        'xlsx',
		        'ppt',
		        'pptx',
                'csv',
                'zip',
                'jpg',
                'jpeg',
                'png'
		    ],

		    inVideos: [
		        'swf',
		        'flash',
		        'youtube',
		        'vimeo',
		        'html',
		        'mp4',
		        'webm',
		        'ogg',
		        '3gp',
		        'flv'
		    ],

		    typeQuestionSurvey: {
		        'open': 1,
		        'single': 2,
		        'multiple': 3,
		        'upload': 4,
		        'matriz': 5
		    },

		    classQuestionSurvey: {
		        'visible': 1,
		        'hidden': 2
		    },

		    typeQuestionField: {
		        'singleText': 1,
		        'longText': 2,
		        'number_format': 3,
		        'full_year': 4,
		        'cities': 5,
		        'pass_confirm': 6,
		        'agree_terms': 7,
		        'email': 8,
		        'url': 9,
		        'url_simple': 10,
		        'image': 11,
		        'image_multiple': 12,
		        'attachment': 13,
		        'date': 14,
		        'select': 15,
		        'ciiu': 16,
		        'education_level': 17,
		        'economic_sector': 18,
		        'currency': 19,
		        'single_check': 20,
		        'multiple_check': 21,
		        'phone': 22,
		        'percentage': 23,
		        'integer': 24,
		        'identification': 25
		    },

		    getInstitution: {
		        'terpel': 37,
		        'ecopetrol': 53
		    },

		    typeNotify: {
		    	'general': 1,
		    	'friendship': 2
		    },

		    getTypePayment: {
		        'voucher': 2
		    },

		    currencyMasks : {
		    	'cop': 'currency-mask-cop',
		    	'usd': 'currency-mask-usd'
		    },

		    typeItemMentoring: {
		        'mentor': 1,
		        'entrepreneurship': 2
		    },

		    getPhases: {
		        'general': 1,
		        'one_challenge': 134,
		        'two_challenge': 137,
		        'three_challenge': 138,
		        'four_challenge': 139,
		        'challenge_1.2': 150
		    },

		    getProgram: {
		        'invitation_entrepreneurs': 113,
		        'club_best': 115,
		        'award_innova': 121,
		        'participants_only': 122
		    },

		    getStateAgreement: {
                'correction': 5,
		        'confirm': 6,
		        'confirmed': 7 ,
		        'active': 8,
		        'removed': 13,
		    },

            getIconTypeAttachment: {
				1: 'fa fa-file-archive-o',
                2: 'fa fa-youtube-play',
                4: 'fa fa-vimeo-square',
			},

			getIconTypeCourseContent: {
				1: 'fa fa-file-text-o',
                2: 'fa fa-newspaper-o',
                3: 'fa fa-file-word-o',
                4: 'fa fa-files-o'
			}
		};

	}).call(this);


	/**
	* Expose the class either via AMD, CommonJS or the global object
	*/
	if (typeof define === 'function' && define.amd) {
		define(function () {
		    return _tp;
		});
	}
	else if (typeof module === 'object' && module.exports){
		module.exports = _tp;
	}
	else {
		window._tp = _tp;
	}

}).call(this);

/**
* Class AgreementModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AgreementModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.index') );
        },
        idAttribute: 'codigo_acuerdo_compra',
        defaults: {
        	// 
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class ArticleModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ArticleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('contenido.index') );
        },
        idAttribute: 'codigo_contenido',
        defaults: {
            'nombre_contenido': '',
            'imagen_contenido': '',
            'texto_contenido' : '',
            'resumen_contenido': '',
            'url_contenido': '',
            'imagen_contenido': '',
            'fuente_contenido': '',
            'landing_contenido': '',
            'privacidad_contenido': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class AssignmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('asignacion.index') );
        },
        idAttribute: 'codigo_asignacion_jurado',
        defaults: {
            'codigo_registro_fase_usuario': 0,
            'codigo_convocatoria': 0,
            'nombre_usuario': '',
            'fecha_asignacion_jurado': '',
            'nombre_estado': '',
            'correo_electronico': '',
            'fecha_evaluacion_jurado': '',
            'lugar_evaluacion_jurado': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        }
    });

})(this, this.document);

/**
* Class AttachmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AttachmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('adjunto.index') );
        },
        idAttribute: 'codigo_adjunto',
        defaults: {
        	//
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CategoryProductModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CategoryProductModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('categoriaproducto.index') );
        },
        idAttribute: 'codigo_categoria_prod_insti',
        defaults: {
            'codigo_categoria_producto': 0,
            'nombre_categoria_producto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class CommitmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CommitmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.compromiso.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            'codigo_carta_compormiso_compra': 0,
            'codigo_usuario': 0,
            'codigo_estado': 0,
            'fecha_carta_compormiso_compra': '',
            'nombre_empresa': '',
            'nombre_representante_legal': '',
            'apellidos_representante_legal': '',
            'identificacion_rep_legal': 0,
            'ciudad_expedicion_id_rep_legal': '',
            'ciudad_empresa': '',
        	'nit_empresa': 0,
            'tipo_usuario': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class CourseModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.index') );
        },
        idAttribute: 'codigo_curso',
        defaults: {
            'nombre_curso': '',
            'descripcion_curso': '',
            'fecha_apertura_curso': '',
            'fecha_cierre_curso': '',
            'codigo_categoria_curso': '',
            'imagen_curso' : '',
            'codigo_orientacion_curso': '',
            'codigo_privacidad_contenido': '',
            'tipo_curso': '',
            'url_curso': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CourseContentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseContentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.tema.contenido.index') );
        },
        idAttribute: 'codigo_contenido_curso',
        defaults: {
        	'titulo_contenido_curso': '',
        	'direccion_adjunto': '',
        	'tipo_contenido_curso': '',
        	'codigo_tipo_adjunto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CourseThemeModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseThemeModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.tema.index') );
        },
        idAttribute: 'codigo_tema_curso',
        defaults: {
        	'codigo_estado': '',
        	'nombre_tema_curso': '',
        	'objetivo_tema_curso': '',
        	'url_tema_curso': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class DiscussionCommentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionCommentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('discusion.comentario.index') );
        },
        idAttribute: 'codigo_comentario',
        defaults: {
            'codigo_discucion': 0,
            'texto_comentario': '',
            'imagen_usuario': '',
            'nickname_usuario': '',
            'contador_like': 0,            
            'fecha_comentario': '',
            'hora_comentario': '',
            'srcparams': '',
            'nombre_usuario': '',
            'owner': false,
            'id_comentario': 0,
            'url_profile': ''
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){

        },
    });

})(this, this.document);

/**
* Class DiscussionSaleAgreementModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionSaleAgreementModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.discusion.index') );
        },
        idAttribute: 'codigo_discucion',
        defaults: {
            'id_discucion': 0,
            'codigo_estado': 0,
            'codigo_usuario': 0,
            'texto_discucion': '',
            'contador_comentarios_discucion': 0,
            'contador_like': 0,
            'nickname_usuario': '',
            'imagen_usuario': '',
            'nombre_usuario': '',
            'fecha_discusion': '',
            'srcparams': '',
            'url_profile': '',
            'origin': '',
            'url_discusion': ''
        }
    });

})(this, this.document);

/**
* Class DocumenterModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.DocumenterModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.documentador.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EvaluationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evaluacion.index') );
        },
        idAttribute: 'codigo_evaluacion_emprendimiento',
        defaults: {
            'nombre_evaluacion_emprendimiento': '',
            'descripcion_evaluacion_emprendimiento': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationAssignmentModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationAssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evaluacion.asignacion.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class EvaluationPurchaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EvaluationPurchaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.evaluacion.index') );
        },
        idAttribute: 'codigo_evaluacion_compra',
        defaults: {
            'codigo_compra' : '',
            'cometario_evaluacion_compra': '',
            'itemsevaluacion': [],
            'answers': [],
            'entregables': []
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class MarketplaceAssignmentModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MarketplaceAssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.asignaciones.index') );
        },
        idAttribute: 'codigo_asignacion_mp',
        defaults: {
            'codigo_registro_fase_usuario' : 0,
            'fecha_asignacion_mp' : '',
            'nombre_usuario' : '',
            'correo_electronico' : '',
            'codigo_estado' : null,
            'nombre_estado' : 0,
            'codigo_registro_fase_usuario' : 0
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * Validate attributes
        * @param Object attrs
        * @param Object opts
        */
        validate: function(attrs, opts) {
            // if (!attrs.codigo_asignacion_mp) {
            //     return "El codigo de la asignación no esta asignado";
            // }
        }
    });

})(this, this.document);

/**
* Class MarketplaceAssignmentModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MarketplaceVoucherModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.vouchers.index') );
        },
        idAttribute: 'codigo_detalle_voucher',
        defaults: {
            'nombre_usuario' : '',
            'correo_electronico' : '',
            'nombre_entidad' : '',
            'valor_detalle_voucher' : 0,
            'saldo_detalle_voucher' : 0,
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },
    });

})(this, this.document);

/**
* Class MenuModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MenuModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('menu.index') );
        },
        idAttribute: 'codigo_menu_institucion',
        defaults: {
            'codigo_menu': 0,
            'nombre_item_menu': '',
            'tipo_enlace_menu_institucion': '',
            'menu_padre': '',
            'icono_menu_item': '',
            'ruta_menu_institucion': '',
            'descripcion_menu_item': '',
            'tipo_menu_institucion': 0 
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);
/**
* Class ParticipantProgramModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ParticipantProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.usuario.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            'nombre_usuario': '',
            'imagen_usuario': '',
            'correo_electronico': '',
            'nombre_entidad': '',
            'codigo_orientacion_convocatoria': 0,
            'visualizacion_usuario': false,
            'codigo_convocatoria': 0,
            'codigo_registro_fase_usuario': 0,
            'total_evaluation': 0,
            'codigo_usuario': 0,
            'approved': false,
            'codigo_estado': 0
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class PhaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.PhaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.index') );
        },
        idAttribute: 'codigo_fase',
        defaults: {
            'nombre_fase': '',
            'codigo_evaluacion_emprendimiento': '',
            'codigo_privacidad_contenido': '',
            'descripcion_fase': '',
            'fase_cancelacion': '',
            'fase_entidad_editable': '',
            'fase_registro': '',
            'fecha_fin_fase': '',
            'fecha_inicio_fase': '',
            'rango_inferior_evaluacion': '',
            'rango_superior_evaluacion': '',
            'resumen_fase': '',
            'url_fase': '',
            'asignacion_especialidad': '',
            'numero_maximo_evaluadores': '',
            'edicion_formulario_registro': '',
            'fecha_edicion_formulario_registro': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProductModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProductModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.index') );
        },
        idAttribute: 'codigo_producto',
        defaults: {
            'nombre_producto' : '',
            'nombre_estado' : ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class ProgramModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.index') );
        },
        idAttribute: 'codigo_convocatoria',
        defaults: {
            'url_convocatoria': '',
            'nombre_convocatoria' : '',
            'imagen_convocatoria' : '',
            'banner_convocatoria' : '',
            'contador_inscritos' : 0,
            'descripcion_convocatoria' : '',
            'resumen_convocatoria' : '',
            'tipo_convocatoria': '',
            'url_externa_convocatoria': '',
            'terminos_convocatoria' : '',
            'politicas_convocatoria' : '',
            'codigo_orientacion_convocatoria': 0,
            'fecha_cierre_registro': '',
            'fecha_cierre_convocatoria': '',
            'texto_boton': '',
            'permanente_convocatoria': '',
            'visualizacion_usuario': '',
            'evaluacion_convocatoria': '',
            'fases' : [],
            'documentos' : [],
            'registered': false,
            'registered_entity': false,
            'opened': false,
            'codigo_estado': 0,
            'contador_like': 0,
            'srcparams': '',
            'userentitys': [],
            'type_user': 0,
            'url_encuesta': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationPurchaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.PurchaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.compra.index') );
        },
        idAttribute: 'codigo_compra',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ParticipantProgramModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ReportProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.reporte.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            'visualizacion_usuario': ''        
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class ReportSurveyModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {
 
    app.ReportSurveyModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('encuesta.reporte.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            // 'visualizacion_usuario': ''        
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class ResultEvaluationModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ResultEvaluationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('resultadoevaluacion.index') );
        },
        idAttribute: 'codigo_resultado_evaluacion',
        defaults: {
            'comentario_resultado_evaluacion': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class RoleModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.RoleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.index') );
        },
        idAttribute: 'id',
        defaults: {
            'title': '',
            'description': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class RoleUserModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.RoleUserModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.rol.index') );
        },
        idAttribute: 'id',
        defaults: {
            'title': '',
            'description': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class SurveyModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.SurveyModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('encuesta.index') );
        },
        idAttribute: 'codigo_encuesta',
        defaults: {
            'url_encuesta': '',
            'nombre_encuesta': '',
            'fecha_encuesta': '',
            'reference_encuesta': '',
            'redirect_to': '',
            'preguntas': [],
            'agrupaciones': [],
            'label_finalizar': '',
            'color_fondo_encuesta': '',
            'color_encuesta': '',
            'imagen_encuesta': '',
            'codigo_usuario': 0,
            'cancelar_encuesta': false,
            'preguardado_encuesta': false
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model options
        */
        initialize: function(attrs, opts){
            //Init attributes

            //Events Listener
        },

        /**
        * validate attributes model in the change
        * @param Object attrs. modified attributes model
        */
        validate: function (attrs) {
            // 
        }
    });

})(this, this.document);

/**
* Class UserModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            'nombre_usuario': '',
            'codigo_ciudad': '',
            'codigo_ciudad': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserRoleModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserRoleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.usuario.index') );
        },
        idAttribute: 'id',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class VoucherModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.VoucherModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('voucher.index') );
        },
        idAttribute: 'codigo_voucher',
        defaults: {
            'access_key': false
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ArticleList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ArticleList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('contenido.index') );
        },
        model: app.ArticleModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AssignmentList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('asignacion.index') );
        },
        model: app.AssignmentModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);
/**
* Class AttachmentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AttachmentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('adjunto.index') );
        },
        model: app.AttachmentModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);


//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CategoryProductsList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('categoriaproducto.index') );
        },
        model: app.CategoryProductModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class CourseContentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseContentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('curso.tema.contenido.index') );
        },
        model: app.CourseContentModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);

/**
* Class CourseList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('curso.index') );
        },
        model: app.CourseModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class CourseThemeList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseThemeList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('curso.tema.index') );
        },
        model: app.CourseThemeModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class DiscussionCommentsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionCommentsList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('discusion.comentario.index') );
		},
		model: app.DiscussionCommentModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* order by
		*/
		comparator: function(){
			// ordenamos por el atributo nombre
			// return cliente.get('nombre');
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class DiscussionSaleAgreementList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionSaleAgreementList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('marketplace.transacciones.discusion.index') );
		},
		model: app.DiscussionSaleAgreementModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class EvaluationAssignmentList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationAssignmentList = Backbone.PageableCollection.extend({

        mode: 'server',
        url: function (){
           return window.Misc.urlFull( Route.route('evaluacion.asignacion.index') );
        },
        model: app.EvaluationAssignmentModel,

        state: {
            firstPage: 0,
            pageSize: 20 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        comparator: function(){
            // ordenamos por el atributo nombre
            // return cliente.get('nombre');
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class EvaluationList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('evaluacion.index') );
        },
        model: app.EvaluationModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class MarketplaceAssignmentList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MarketplaceAssignmentList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('marketplace.asignaciones.index') );
        },
        model: app.MarketplaceAssignmentModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MenuList = Backbone.Collection.extend({

        url: function () {
        	return window.Misc.urlFull( Route.route('menu.index') );
        },
        model: app.MenuModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);
/**
* Class ParticipantProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ParticipantProgramList = Backbone.PageableCollection.extend({

        mode: 'server',
        url: function (){
           return window.Misc.urlFull( Route.route('convocatoria.usuario.index') );
        },
        model: app.ParticipantProgramModel,

        state: {
            firstPage: 0,
            pageSize: 20 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        comparator: function(){
            // ordenamos por el atributo nombre
            // return cliente.get('nombre');
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProductList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProductList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('marketplace.index') );
        },
        model: app.ProductModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProgramPhasesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProgramPhasesList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.fase.index') );
        },
        model: app.PhaseModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProgramList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.index') );
        },
        model: app.ProgramModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class PurchasesList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.PurchasesList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('marketplace.compra.index') );
        },
        model: app.PurchaseModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ResultEvaluationList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('resultadoevaluacion.index') );
        },
        model: app.ResultEvaluationModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class RolesUserList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.RolesUserList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('usuario.rol.index') );
        },
        model: app.RoleUserModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

/**
* Class UsersRoleList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersRoleList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('rol.usuario.index') );
        },
        model: app.UserRoleModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

/**
* Class ConfirmWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ConfirmWindow = Backbone.View.extend({

        el: '#modal-base-confirm-tp',
        parameters: {
            template: _.template( ($('#project-confirm-remove-tpl').html() || '') ),
            titleConfirm: '',
            onConfirm: null,
            callBack: null,
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            this.setElement(this.el);

            var attributes = {};

            // extend attributes confirm window
            if( this.modal instanceof Backbone.Model ) _.extend(attributes, this.modal.toJSON(), this.parameters.dataFilter);

            // delegate events
			this.stopListening();
			this.undelegateEvents();
			this.$el.off('click');
			this.delegateEvents({
				'click .confirm-action': 'onConfirm'
			});

            // Change modal title and content
            this.$el.find('.content-modal').html( this.model instanceof Backbone.Model && typeof this.parameters.template == 'function' ?
                this.parameters.template(this.model.toJSON())
                : ( typeof this.parameters.template == 'function' ? this.parameters.template({}) : this.parameters.template) );
            this.$el.find('.inner-title-modal').html( this.parameters['titleConfirm'] );
            this.$el.modal("show");


            return this;
        },

        /**
        * Project Close Confirm
        */
        onConfirm: function (e) {

            e.preventDefault();
            var _this = this;

            this.$el.modal('hide');

            if( typeof this.parameters.onConfirm == 'function' ) {
                this.parameters.onConfirm.call(this, this.parameters.dataFilter );
            }else {
                this.model.destroy({
                    processData: true,
                    wait: true,
                    data: _.extend({ '_token': $('meta[name="csrf-token"]').attr('content')}, this.parameters.dataFilter),
                    success: function(model, resp) {
                        resp || (resp = {});

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ) {

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        };
                        _.extend( _this.configAlert, config );

                        if( resp.success ){
                            if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, true, resp, _this.parameters.dataFilter);
                        }else{
                            window.Misc.showAlertBox( _this.configAlert );
                            if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, false, resp, _this.parameters.dataFilter);
                        }
                    }
                });
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class CourseContentWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseContentWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'change .data-option': 'onChangeTypeCourseContent',
            'change .type-attachment': 'onChangeTypeAttachment'
		},
        parameters: {
            template: _.template( ($('#form-modal-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render', 'onReadyFile', 'onCompleteLoadFile');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );


            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {

            this.setElement(this.el);

            var attributes = {};

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model);

            // Change modal text and content
            this.$el.find('.content-modal').html(this.parameters.template(this.model.toJSON()));

            if( !_.isUndefined(this.model.id) ){
                this.optionTypeCourseContent( this.model.get('tipo_contenido_curso') );
                this.optionTypeAttachment( this.model.get('codigo_tipo_adjunto') );
            }

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /*
        * Value selected data option
        */
        optionTypeCourseContent: function (param) {

            var dataOption = this.$el.find('#course-content-type');

            if(param == window._tp.getTypeCourseContent['attachment']){
                var templateAttachment = _.template( ($('#attachment-type-tpl').html() || '') );
                dataOption.html( templateAttachment(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeCourseContent['article']){
                var templateArticle = _.template( ($('#article-tpl').html() || '') );
                dataOption.html( templateArticle(this.model.toJSON()) );
                ReactDOM.render(React.createElement(ProjectEditor, {
                    content: this.model,
                    formCreate: this.$formModal,
                    value: this.model.get('descripcion_contenido_curso'),
                    nameField: "descripcion_contenido_curso",
                    column: "col-md-12",
                    previewHide: true,
                    textHeight: 350
                }, null), document.getElementById('course-content-project-editor'));
            }

            if(param == window._tp.getTypeCourseContent['evaluation']){
                var templateEvaluation = _.template( ($('#evaluation-tpl').html() || '') );
                dataOption.html( templateEvaluation(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeCourseContent['homework']){
                var templateHomework = _.template( ($('#homework-tpl').html() || '') );
                dataOption.html( templateAttachmentFile(this.model.toJSON()) );
            }

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('#tipo_contenido_curso').attr("disabled", true);
                this.optionTypeAttachment( this.model.get('codigo_tipo_adjunto') );
                this.$el.find('input[name=descripcion_contenido_curso]').val( this.model.get('descripcion_contenido_curso') );
            }
        },

        /*
        * Value selected data option event
        */
        onChangeTypeCourseContent: function (e) {
            e.preventDefault();
            var optionChange = $(e.target).find('option:selected').val();
            this.optionTypeCourseContent(optionChange);
        },

        /*
        * Value selected attachment type
        */
        optionTypeAttachment: function (param) {
            var attachmentType = this.$el.find('#attachment-type');

            if(param == window._tp.getTypeAttachment['youtube'] || param == window._tp.getTypeAttachment['vimeo']){
                var templateAttachmentVideo = _.template( ($('#attachment-type-video-tpl').html() || '') );
                attachmentType.html( templateAttachmentVideo(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeAttachment['pdf']){
                var templateAttachmentFile = _.template( ($('#attachment-type-file-tpl').html() || '') );
                attachmentType.html( templateAttachmentFile(this.model.toJSON()) );
                this.$uploaderFile = this.$('#attachment-course-themes');

                // render uploader plugin
                this.renderUploaderFile();
            }
        },

        /*
        * Value selected attachment type event
        */
        onChangeTypeAttachment: function (e) {
            e.preventDefault();

            var optionChange = $(e.target).find('option:selected').val();
            this.optionTypeAttachment(optionChange);
        },

        // ==============================================
		//           start attachment uploader
		// ==============================================
		/**
		* render files uploader
		*/
		renderUploaderFile: function () {
			var _this = this;

			this.$uploaderFile.fineUploader({
				debug: false,
				template: 'qq-attachments-template',
				request: {
					inputName: 'file',
					endpoint: window.Misc.urlFull(Route.route('file.upload')),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content'),
					}
				},
				thumbnails: {
					placeholders: {
						waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
						notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
					}
				},
				autoUpload: true,
				multiple: false,
				validation: {
					allowedExtensions: window._tp.inDocs,
					itemLimit: 0,
					stopOnFirstInvalidFile: false,
					sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
				},
				// Events handlers
				callbacks: {
					onSubmitted: _this.onReadyFile,
					onComplete: this.onCompleteLoadFile,
                    onStatusChange: function (id, oldStatus, newStatus) {

                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {

                            window.setTimeout(function () {
                                var $itemFile = _this.$uploaderFile.fineUploader('getItemByFileId', id);
                            }, 500);
                        }
                    }
				},
				dragAndDrop: {
					extraDropzones: []
				},
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...'
                },
				showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        /**
        * when the file is put over loader
        * @param Number id
        * @param String name
        */
        onReadyFile: function (id, name) {
        	this.ready();
        },

        /**
		* complete upload of file
		* @param Number id
		* @param Strinf name
		* @param Object resp
		*/
		onCompleteLoadFile: function (id, name, resp) {

            this.$('[name="direccion_adjunto"]').val(resp.file_path);
		},

        /**
		* when item was loaded
        * @param $itemFile Element
        * @param fileObj Object
		*/
		itemWasLoaded: function ($itemFile, fileObj) {

			$itemFile.find('.preview-link').attr('href', fileObj.direccion_adjunto);
		},

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                 _.extend(data, this.parameters.data);

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class FilterData extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.FilterData = Backbone.View.extend({

		className: 'block-filters-choice',
		events: {
			'change select.change-choice': 'onChoice',
			'change .check-filter': 'onChecked',
			'keydown .keyup-search': 'onSearchName',
			'click .clean-filters': 'onCleanFilters',
            'click .btn-search': 'onSearchName'
		},
		parameters: {
			nameForm: '',
			dataFilter: {},
			callBackFilter: null
		},
		searching: false,
		oldXhr: false,

		/**
		* Constructor Method
		*/
		initialize: function(opts) {

			if(opts !== undefined && _.isObject(opts.parameters))
				this.parameters = _.extend({}, this.parameters, opts.parameters);

			//Init Attributes
			this.$formFilter = this.$(this.parameters.nameForm);

			// delegate events
			this.events['submit '+ this.parameters.nameForm] = 'onSubmitFilter';
			this.undelegateEvents();
			this.delegateEvents(this.events);

			// Events Listener
			// this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.requestServer );
			this.listenTo( this.collection, 'sync', this.responseServer );

			this.render();
            this.fillFields();
		},

		/*
		* Render View Element
		*/
		render: function () {

			return this;
		},

        fillFields: function () {
            _.each(this.parameters.dataFilter, function (value, name) {
                this.$formFilter.find('[name="'+ name +'"]').val(value);
            }.bind(this));
        },

		/**
		* request server
		*/
		requestServer: function (target, xhr, opts) {

			if(this.oldXhr) this.oldXhr.abort();
			delete this.oldXhr;

			this.oldXhr = xhr;
		},

		// response server
		responseServer: function (target, resp, opts) {

			this.$(this.parameters.nameForm).find(':submit').removeClass('disabled');
		},

		/**
		* on submit form
		*/
		onSubmitFilter: function (e) {
			e.preventDefault();

			var $formFilter = $(e.target);

			this.filter( $formFilter );
		},

		/**
		* change options on selects
		*/
		onChoice: function (e) {

		   var $formFilter = $(e.currentTarget).closest('form');

		   this.filter( $formFilter );
		},

		/**
		* change checked option filters
		*/
		onChecked: function (e) {

			var $formFilter = $(e.currentTarget).closest('form'),
				$check = $(e.target),
				replaces = {};

			replaces[ $check.attr('name') ] = $check.prop('checked');

			this.filter( $formFilter, replaces);
		},

		/**
		* with each key up filter
		*/
		onSearchName: function (e) {

			var $formFilter = $(e.currentTarget).closest('form');

			this.searchTimeout( $formFilter );
		},

		/**
		* clean data filters
		*/
		onCleanFilters: function (e){
			e.preventDefault();
			var $formFilter = $(e.currentTarget).closest('form');

			// reset fields
			this.resetFields($formFilter);

			this.filter( $formFilter, 'reset' );
		},

		/**
		* filter form data
		* @param Object|jQuery $formFilter
		*/
		filter: function ($formFilter, replaces) {

			replaces || (replaces = {});

			var _this = this,
				data = window.Misc.formToJson( $formFilter );

			// replace data attributes
			if( _.isObject(replaces) ) {
				_.each(replaces, function (value, key) {
					if( value == false ) data[ key ] = '';
				});
			}else if( replaces.toLowerCase() == 'reset' ) {
				this.parameters.dataFilter = {};
			}

			// extend dataFilter
			_.extend(this.parameters.dataFilter, data);

			// delete form token
			if( ({}).hasOwnProperty.call(this.parameters.dataFilter, '_token') ) {
				delete this.parameters.dataFilter['_token'];
			}

			// detele empty params
			_.each(_this.parameters.dataFilter, function (value, key) {

				if( value == '' || value === null || value === undefined ) {
					delete _this.parameters.dataFilter[key];
				}
			});

			$formFilter.find(':submit').addClass('disabled');

			if( typeof this.parameters.callBackFilter == 'function' ) {
				this.parameters.callBackFilter.call(null, this.parameters.dataFilter );

			}else {

				if( Backbone.PageableCollection !== undefined && this.collection instanceof Backbone.PageableCollection ) {
					this.collection.getFirstPage( {reset:true, data:this.parameters.dataFilter} );
					return;
				}

				this.collection.fetch(this.parameters.dataFilter, {reset:true, wait:true});
			}
		},

		/**
		* searching in a time established
		* @param $formFilter Element
		* @param replace Object
		*/
		searchTimeout: function ($formFilter, replaces) {

			window.clearTimeout( this.searching );
			delete this.searching;

			this.searching = window.setTimeout(function () {

	   			this.filter( $formFilter, replaces);

			}.bind(this), 500);
		},

		/**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
			var $resetedInputs = $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio, .select-dropdown').val('');

			// reset selects
			parentForm[0].reset();
			$(parentForm).find('select').trigger('change.select2')
										.prop('selectedIndex', 0);
		}
	});

})(jQuery, this, this.document);

/**
* Class GlobalView  of Backbone
* @author KOI || @dropecamargo
* @link http://koi-ti.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.GlobalView = Backbone.View.extend({

      	el: 'body',
		events: {
            'click #menu_toggle': 'clickSidebar'
		},

        /**
        * Constructor Method
        */
		initialize: function() {
			// Initialize
		},

		clickSidebar: function(e) {
			e.preventDefault();

			var expiration = new Date();
			expiration.setFullYear(expiration.getFullYear() + 1);

			// Create or update the cookie:
			document.cookie = "menu_toggle=" + (this.$el.hasClass('nav-md') ? 'nav-md' : 'nav-sm') + "; path=/; expires=" + expiration.toUTCString();
		}
    });


})(jQuery, this, this.document);

/**
* Class Paginator extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.Paginator = Backbone.View.extend({

        tagName: 'ul' ,
        className: 'pagination',
        template: _.template( ($('#pagination-tpl').html() || '') ),
        maxLen: 8,
        events: {
            'click .arrow.start-page a': 'onStartPage',
            'click .arrow.end-page a': 'onEndPage',
            'click .arrow.prev-page a': 'onPrevPage',
            'click .arrow.next-page a': 'onNextPage',
            'click li:not(.arrow) a': 'onGetPage'
        },
        parameters: {
            nameForm: '',
            data: {}
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'onReasignLen');

            // extend view parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            if( ! this.collection instanceof Backbone.PageableCollection )
                return;

            //Init Attributes
            this.$formFilter = this.parameters['nameForm'];

            // Events Listener
            // this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.render );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // handler with resize window event
            this.onReasignLen();
            $(window).off('resize load', this.onReasignLen);
            $(window).on('resize load', this.onReasignLen);
        },


        /*
        * Render View Element
        */
        render: function () {

            var items = this.buildItems();
            var attributes = { items: items };
            this.$el.html( this.template(attributes) );

            this.$el.find('li.arrow').removeClass('unavailable')
                                     .addClass('waves-effect')
                                     .find('a').removeClass('disabled');

            if( this.collection.state.firstPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.prev-page, li.arrow.start-page').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                    .find('a').addClass('disabled');
            }
            if( this.collection.state.lastPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.next-page, li.arrow.end-page').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                   .find('a').addClass('disabled');
            }

            return this;
        },

        /**
        * to calculate split on pagination
        */
        calSplit: function (start) {

            var splitAt = [],
                len = this.collection.state.totalPages,
                maxLen1_2 = Math.floor(this.maxLen/2),
                startPag = 0;
                maxLen1_2End = len - maxLen1_2;

            splitAt[0] = maxLen1_2;
            startPag = this.collection.state.currentPage - maxLen1_2 > 0 ? this.collection.state.currentPage - maxLen1_2 : 0;

            if( this.collection.state.currentPage >= maxLen1_2 ){
                splitAt[0] = this.collection.state.currentPage + 1;
            }
            splitAt[1] = maxLen1_2End;

            return {
                'startPag': startPag,
                'splitAt': splitAt
            };
        },

        /**
        * build pagination items object
        */
        buildItems: function () {
            var items = new Array(),
                startPag = 0,
                splitAt = [0,0],
                flagHellip = true;

            confPagination = this.calSplit();
            startPag = confPagination.startPag;
            splitAt = confPagination.splitAt;

            for (var i=startPag, len=this.collection.state.totalPages; i < len; i++) {

                if( i > splitAt[0] && i <= splitAt[1] ){

                    if( flagHellip ){
                        items.push({
                            indx: '',
                            title: '...',
                            classes: 'unavailable'
                        });
                        flagHellip = false;
                    }
                    continue;
                }

                items.push({
                    indx: i,
                    title: i+1,
                    classes: this.collection.state.currentPage == i ? 'current active' : ''
                });
            }

            return items;
        },

        // response server
        responseServer: function (collection, resp, opts) {
            // body...
        },

        /**
        * re asign length for mobile resolution
        */
        onReasignLen: function (e) {

            // if browser window is least 1024px
            if( $(window).width() <= 480 ) {
                this.maxLen = 4;
            }else if( $(window).width() <= 640 ) {
                this.maxLen = 6;
            } else {
                this.maxLen = 8;
            }

            // reload pagination
            this.render();
        },

        /**
        * event to fetch start page
        */
        onStartPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if(this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getFirstPage({reset:true, data: this.parameters.dataFilter});
        },

        /**
        * event to fetch end page
        */
        onEndPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if(this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getLastPage({reset:true, data: this.parameters.dataFilter});
        },

        /**
        * event to fetch the previous page
        */
        onPrevPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if(this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            if(this.collection.state.currentPage > this.collection.state.firstPage){
                this.collection.getPreviousPage({reset:true, data: this.parameters.dataFilter});
            }
        },

        /**
        * event to fetch the next page
        */
        onNextPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if(this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            if(this.collection.state.currentPage < this.collection.state.lastPage){
                this.collection.getNextPage({reset:true, data: this.parameters.dataFilter});
            }
        },

        /**
        * event to fecth a page
        */
        onGetPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var indx = $(e.currentTarget).attr('href').replace(/^#/, '');

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if(this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getPage(parseInt(indx), {reset: true, data: this.parameters.dataFilter});
        }
    });

})(jQuery, this, this.document);

/**
* Class ProgramPhasesWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'ifChanged #edicion_formulario_registro': 'onFormEdition'
		},
        parameters: {
            template: _.template( ($('#form-modal-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {

            var _this = this;

            var attributes = {};

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model.toJSON());

            // Change modal text and content
            this.$el.find('.modal-title').html('Agregar fase');
            this.$el.find('.content-modal').html( this.parameters.template(attributes) );

            this.$el.modal("show").removeAttr('tabindex');
            this.ready();

            // render editor
            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.model,
                formCreate: this.$formModal,
                value: this.model.get('descripcion_fase'),
                nameField: "descripcion_fase",
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-fase-editor'));

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('input[name=descripcion_fase]').val( this.model.get('descripcion_fase') );

                if(this.model.get('edicion_formulario_registro')){
                    this.optionFormEditionDate( this.model.get('fecha_edicion_formulario_registro') );
                }
            }

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        /**
        * Display input date edition form create
        */
        onFormEdition: function (e) {

            if($(e.target).is(':checked')){
                this.optionFormEditionDate();
            }else{
                $('#form-edition-date').remove();
            }
        },

        /*
        * Display input date edition form edit
        */
        optionFormEditionDate: function (param) {
            var itemFormEditionDate = _.template( ($('#item-registry-form-edition-date-tpl').html() || '') );
            var wrapFormEditionDate = this.$el.find('#registry-form-edition-date');
            wrapFormEditionDate.html( itemFormEditionDate );
            this.ready();

            if(param){
                $('#form-edition-date').find('#fecha_edicion_formulario_registro').val(param);
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                data['codigo_convocatoria'] = this.model.get('codigo_convocatoria');
                _.extend(data, this.parameters.data);

            this.model.save(data, {wait: true, patch:true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );
                        }else{
                            window.Misc.showAlertBox( confCrop );

                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class WysiwygView extends of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.WysiwygView = Backbone.View.extend({
        template: _.template( ($('#bootstrap-wysiwyg-tpl').html() || '') ),
        events: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if ( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({},this.parameters, opts.parameters);
            };

            // Render
            this.render();
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {},
            _this = this;
            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        }
    });    

})(jQuery, this, this.document);

/**
* Class ArticleCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleCreateEditView = Backbone.View.extend({
        el: '#articles-content',
        events: {
            'submit #form-article': 'addArticle'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.$wrapperImgToCrop = this.$('#wrap-article-uploader-tocrop');
            this.$formCreate = this.$('#form-article');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);
                    app.AppRouter.navigate( Route.route('contenido.edit',{contenido: this.model.get('codigo_contenido')}) );

                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add article
        */
        addArticle: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-article'),
				imgCrop: this.$('#img-article-tocrop'),
				previewImg: this.$('#article-preview-tocrop'),
				uploaderImg: this.$('#uploader-article-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-article')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_contenido', resp.file_path);
                                _this.$('[name="imagen_contenido"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
   });

})(jQuery, this, this.document);

/**
* Class ArticleDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleDetailView = Backbone.View.extend({
        el: '#articles-content',
        events: {
            'submit #form-article': 'addArticle'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            // this.voucherList = new app.PurchasesList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        addArticle: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            data.codigo_contenido = this.model.get('codigo_contenido');
            this.model.save( data, {patch: true, wait: true} );
        }
   });

})(jQuery, this, this.document);

/**
* Class ArticleItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#content-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-content-confirm-tpl').html() || '') ),
        events: {
            'click .danger': 'onModalConfirm',
            'click .success': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        /**
		* Render view comment by model
		* @param Object articleModel Model instance
		*/
		addOne: function (articleModel) {

		   var view = new app.ArticleListView({
				model: articleModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

		},

		/**
		* Render all view Marketplace of the collection
		*/
		addAll: function () {
			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ArticleListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleListView = Backbone.View.extend({
        el: '#articles-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // initialize reference to elements
            this.$formFilter = this.$('#form-article-filter');
            this.$postsWrap = this.$('#list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-article-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': '#form-filters-marketplace',
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getFirstData);
        },

        render: function () {
            var _this = this;
            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {

                            // navigate to route
                            app.AppRouter.navigate( Route.route('contenido.index', newDataFilter), {trigger: false, replace: true} );
                            _this.getFirstData(newDataFilter, true)
                        },
                        'dataFilter': _.extend({}, _this.parameters.dataFilter)
                    }
                });
            });
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getFirstData: function  (dataFilter, replace) {

            dataFilter || (dataFilter = {});
            replace || (replace = false);

            if(replace) {
                this.parameters.dataFilter = dataFilter;
            }else{
                _.extend( this.parameters.dataFilter, dataFilter );
            }

            this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },


        /**
		* Render view comment by model
		* @param Object marketPlaceModel Model instance
		*/
		addOne: function (articleModel) {

		   var view = new app.ArticleItemView({
				model: articleModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(articleModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Marketplace of the collection
		*/
		addAll: function () {
			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$postsWrap );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});

			window.Misc.removeSpinner({'wrap': this.$postsWrap})

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

			var fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1,
				toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class CourseContentItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseContentItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'dd-item dd3-item',
        templateCourseContent: _.template( ($('#item-attachment-theme-tpl').html() || '') ),
        templateConfirm: _.template( ($('#course-attachment-delete-tpl').html() || '') ),
        events: {
            'click .edit-course-content': 'onEdit',
            'click .active-course-content-theme': 'onModalConfirm',
            'click .inactive-course-content-theme': 'onModalConfirm',
        },
		parameters: {
		   template: 'templateCourseContent'
		},
        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$el.data('codigo_contenido_curso', this.model.get('codigo_contenido_curso'));
            this.$el.data('orden_contenido_curso', this.model.get('orden_contenido_curso'));

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            return this;
        },

        /*
        * Modal edit content
        */
        onEdit: function (e) {
            e.preventDefault();

            this.sendCourseContent = new app.CourseContentWindow({
                model: this.model,
                parameters: {
                    data:{
                        codigo_contenido_curso: this.model.get('codigo_contenido_curso'),
                    }
                }
            });

            this.sendCourseContent.render();
        },


        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                _.extend(_this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },
    });

})(jQuery, this, this.document);

/**
* Class CourseCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseCreateEditView = Backbone.View.extend({
        el: '#course-content',
        templateUrlExternal: _.template( ($('#url-external-course-tpl').html() || '') ),
        events: {
            'submit #form-course': 'addCourse',
            'change #codigo_orientacion_curso': 'onFields'
        },
        parameters: {
            codigo_curso: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            if(this.model.id){
                this.fieldsShow(this.$el.find('#codigo_orientacion_curso').val());
            }

            // Events Listener
            // this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // references
            this.$wrapperCourseThemes = this.$('#wrapper-render-themes');

            // Initialize attributes
            this.$wrapperImgToCrop = this.$('#wrap-course-uploader-tocrop');
            this.$formCreate = this.$('#form-course');
            this.$formAddThemes = this.$('#form-add-themes-course');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            this.courseThemeView = new app.CourseThemeView({
                el: this.$wrapperCourseThemes,
                model: this.model,
                collection: this.collection
            });

            this.courseThemeView.render();
        },

        // Event change field
        onFields: function (e) {
            e.preventDefault();
            this.fieldsShow($(e.target).val());
        },

        // Render section url external and survey
        fieldsShow: function (param) {
            var urlExternalProgram = this.$el.find('#url-external-course');

            if( param == window._tp.courseOrientation['external'] ){
                urlExternalProgram.html( this.templateUrlExternal );
            }

            if( param == window._tp.courseOrientation['internal'] ){
                $('#url-external-section').remove();
            }
        },

        /**
		* render main image
		*/
		renderMainImage: function (model, value, opts) {
			this.ready();
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    window.Misc.redirect( app.AppRouter.navigate( Route.route('curso.edit',{curso: this.model.get('codigo_curso')}) ) );
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /**
        * Add new course
        */
        addCourse: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true, patch: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-course'),
				imgCrop: this.$('#img-course-tocrop'),
				previewImg: this.$('#course-preview-tocrop'),
				uploaderImg: this.$('#uploader-course-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 651 * 4,
					maxHeightImg : 453 * 4,
					minWidthImg : 651,
					minHeightImg : 453
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-course')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {

                            if( resp.success ){
                                _this.$('[name="imagen_curso"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
   });

})(jQuery, this, this.document);

/**
* Class CourseItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#course-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-course-tpl').html() || '') ),
        events: {
            'click .danger': 'onModalConfirm',
            'click .success': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class CourseListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseListView = Backbone.View.extend({
        el: '#course-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // initialize reference to elements
            this.$formFilter = this.$('#form-course-filter');
            this.$postsWrap = this.$('#list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-course-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': '#form-filters-marketplace',
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getFirstData);
        },

        render: function () {
            var _this = this;

            // set block filter
			this.$blockFiltersMenu.each(function(index, el) {
				var blockFilterMenu = new app.FilterData({
					el: el,
					collection: _this.collection,
					parameters: {
						'nameForm': _this.$formFilter,
						'callBackFilter': function (newDataFilter) {

							// navigate to route
							app.AppRouter.navigate( Route.route('curso.index', newDataFilter), {trigger: false, replace: true} );
                            _this.getFirstData(newDataFilter, true)
						},
						'dataFilter': _.extend({}, _this.parameters.dataFilter)
					}
				});
			});
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getFirstData: function  (dataFilter, replace) {

            dataFilter || (dataFilter = {});
            replace || (replace = false);

            if(replace) {
                this.parameters.dataFilter = dataFilter;
            }else{
                _.extend( this.parameters.dataFilter, dataFilter );
            }

            this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object courseModel Model instance
		*/
		addOne: function (courseModel) {

		   var view = new app.CourseItemView({
				model: courseModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(courseModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$postsWrap );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});

			window.Misc.removeSpinner({'wrap': this.$postsWrap})

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

			var fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1,
				toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class CourseThemeView extends of Backbone View
* @author TuProyecto || Desarrolladora : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseThemeView = Backbone.View.extend({
        template: _.template( ($('#item-theme-course-tpl').html() || '') ),
        events: {
            'submit #form-add-themes-course' : 'onAddTheme',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);


            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Reference to elements
            this.$wrapperThemes = this.$('#accordion');

            //Init attributes
            this.themesList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('curso.tema.index')),
                model: Backbone.Model.extend({ idAttribute: 'codigo_tema_curso', urlRoot: window.Misc.urlFull( Route.route('curso.tema.index')) })
            }) );

            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.themesList, 'request', this.loadSpinner );
            this.listenTo( this.themesList, 'add', this.addOneActivity );
            this.listenTo( this.themesList, 'change', this.addOne );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            this.$formAddThemes = this.$('#form-add-themes-course');

            // reference to views
            this.referenceViews();
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.validateForm == 'function' ){
                window.initComponent.validateForm();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
		* Render view comment by model
		* @param Object courseTheme Model instance
		*/
		addOne: function (courseTheme) {

            var view = new app.CourseThemeListView({
				model: courseTheme,
				parameters: _.extend(this.parameters, {
					template: 'templateThemeCourse'
				})
			});

			this.$wrapperThemes.append( view.render().el );

            this.resetFields( this.$formAddThemes.find('[name="fields_themes_course"]') );
		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperThemes.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* add new development activity
		*/
		onAddTheme: function (e) {
			e.preventDefault();

			var _this = this,
                data = window.Misc.formToJson(this.$formAddThemes),
				newData = _.pick(data, 'nombre_tema_curso', 'objetivo_tema_curso');
			newData['codigo_curso'] = this.model.get('codigo_curso');

            this.themesList.create(newData, {success: function(model, resp, opts){

                window.Misc.removeSpinner({
                    'wrap': this.$el,
                    'direct': false
                });

                // response success or error
                var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                        : resp.errors;

                if( _.isObject( resp.errors ) ){

                    var listError = '<ul>';

                    $.each(resp.errors, function(field, item) {
                         listError += '<li>'+ item[0] +'</li>';
                    });
                    listError += '</ul>';

                    text = listError;
                }

                var config = {
                    'text': text,
                    'type': type
                }
                _.extend(_this.configAlert, config);

                //complete proccess
                if( resp.success !== undefined ){
                    if( resp.success ){
                        window.Misc.showAlertBox( _.extend({title:'Mensaje'}, _this.configAlert) );
                    }else{
                        window.Misc.showAlertBox( _.extend({title:'Información'}, _this.configAlert) );
                    }
                }
            }.bind(this)});
		},

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperThemes );
        },


        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {

			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('').removeAttr();

			this.ready();
		}
   });

})(jQuery, this, this.document);

/**
* Class CourseThemeListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.CourseThemeListView = Backbone.View.extend({
        templateThemeCourse: _.template( ($('#item-theme-course-tpl').html() || '') ),
        templateConfirm: _.template( ($('#course-theme-delete-tpl').html() || '') ),
		events: {
            'change .dd': 'onGetNestable',
            'click .active-theme': 'onModalConfirm',
            'click .inactive-theme': 'onModalConfirm',
            'click .attachment-accordion': 'onGetAttachment',
            'click .add-attachment-theme': 'onModalAttachment'
		},
		parameters: {
		   template: 'templateThemeCourse'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // Collection attachments
            this.courseContentList = new app.CourseContentList();
            this.courseContentList.comparator = 'orden_contenido_curso';

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.courseContentList, 'add', this.addCourseContent );
			this.listenTo( this.courseContentList, 'reset', this.addCourseContents );
            this.listenTo( this.courseContentList, 'request', this.loadSpinner );
            this.listenTo( this.courseContentList, 'sync', this.responseServer );
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            // Reference to elements
            this.$wrapperContent = this.$('#nestable');

			return this;
		},

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configNestable == 'function' ){
                window.initComponent.configNestable();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Change position
        */
        onGetNestable: function (e) {
            var _this = this;
            var sortedItems = $(e.target).nestable('serialize');

            _.each(sortedItems, function (sortItem, indx) {
                sortItem.orden_contenido_curso = indx + 1;
            });

            $.post( window.Misc.urlFull( Route.route('curso.tema.contenido.orden') ), {
                '_token': $('meta[name=csrf-token]').attr('content'),
                data: sortedItems
            }).success( function (resp){

                window.Misc.removeSpinner({
                    wrap: _this.$el,
                    direct: false
                });

                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox({
                            text: resp.message,
                            type: 'success',
                            closeTime: 5000
                        });

                        // Sort new collection
                        _this.courseContentList.set(sortedItems, {merge:true, add:false, remove:false});
                    }else {
                        window.Misc.showAlertBox({
                            text: resp.errors,
                            type: 'alert',
                            closeTime: 5000
                        });

                        // Sort initial collection
                        _this.addCourseContents();
                    }
                }
            });

        },

        /**
		* Render view comment by model
		* @param Object coursecontent Model instance
		*/
		addCourseContent: function (coursecontent) {

            var view = new app.CourseContentItemView({
				model: coursecontent,
				parameters: {
					template: 'templateCourseContent'
				}
			});

			this.$wrapperContent.find('ol').append( view.render().el );
            this.ready();
		},

        /**
		* Render all view Course of the collection
		*/
		addCourseContents: function () {
			this.$wrapperContent.find('ol').html('');
			this.courseContentList.forEach( this.addCourseContent, this );
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * Modal course content
        */
		onModalAttachment: function (e) {
			e.preventDefault();

            // Course content model
            this.courseContentModel = new app.CourseContentModel();
            this.listenToOnce( this.courseContentModel, 'change:codigo_contenido_curso', function (model) {
                this.courseContentList.add(model);
            });

            this.sendCourseContent = new app.CourseContentWindow({
                model: this.courseContentModel,
                parameters: {
                    data:{
                        codigo_tema_curso: this.model.get('codigo_tema_curso')
                    }
                }
            });

            this.sendCourseContent.render();
		},

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /*
        * Get collection from theme
        */
        onGetAttachment: function (e){
            e.preventDefault();

            var ariaExpanded = $(e.currentTarget).attr('aria-expanded');

            if( ariaExpanded == 'false' ){
                this.courseContentList.fetch({
                    data: {themeCourse: this.model.get('codigo_tema_curso')},
                    reset: true
                });
            }
        }

	});

})(jQuery, this, this.document);

/**
* Class DiscussionView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionView = Backbone.View.extend({
        el: '#discussion-content',
        tagName: 'article',
        className: 'discussion-post-box',
        template: _.template( ($('#discussion-tpl').html() || '') ),
        templateComments: _.template( ($('#discussion-item-tpl').html() || '') ),
        events: {
            'submit .form-comment-discussion': 'onStoreComment',
            'click .discussion-post-hide': 'onHide',
            'click .post-footer-box .show-user-likes': 'onShowUserLikes'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$wrapperPosts = $('#wrapper-posts-discussion');
            this.collectionComments = new app.DiscussionCommentsList();
            this.discussionParticipantsList = new app.DiscussionParticipantsList();
            this.likeList = new app.LikeList();
            this.$modalBase = $('#modal-base-tp');

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
            // Events Listener
            this.listenTo( this.model, 'change:id_discucion', this.render );
            this.listenTo( this.model, "change:contador_comentarios_discucion", this.incrementComments );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.collectionComments, 'add', this.countNewComment );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function () {

            this.attributes = this.model.toJSON();

            this.$el.html( this.template(this.attributes ) )

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 260});

            // overwrite model id attribute
            if( this.model.changed.id_discucion !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_discucion';
                this.model.set( {'codigo_discucion': this.model.get('codigo_discucion')}, {'silent':true} );

                // reference to views
                this.renderDiscussionComments();
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // trigger libraries
            if( _.has($.fn, 'foundation') ) {
            	$(document).foundation('abide', 'reflow');
            }

            // reload plugins
            if( typeof window.initComponent.initConfigForm == 'function' )
            	window.initComponent.initConfigForm();
        },

        /**
        * Reference to views
        */
        referenceViews: function () {

            this.$wrapperParticipants = this.$('#participant-discussion');
            this.$formComment = this.$('.form-comment-discussion');
            this.$commentsList = this.$('.comments-discussion-list');
            this.$dataCountComments = this.$('.data-count-comments');
            this.$containerMore = this.$('.container-more');
            this.$likeLink = this.$('.post-footer-box .TPlikelink');

            this.$countLikes = this.$('.post-footer-box .data-count-likes');

            this.$el.find('.discussion-comments-box').slideToggle(100);
            this.$el.find('.comments-discussion-list').slideToggle(100);

            // instance of user participants discussion view
            this.discussionParticipantsListView = new app.DiscussionParticipantsListView({
                el: this.$wrapperParticipants,
                collection: this.discussionParticipantsList,
                parameters: {
                    'discussion': this.model.get('codigo_discucion')
                }
            });

            //to render like link for post
            this.likeLinkView = new app.LikeView({
                el: this.$likeLink,
                collection: this.likeList,
                attributes: {
                    'data-srcparams': this.model.get('srcparams')
                }
            });
            this.likeLinkView.$countLikes = this.$countLikes;

            // to render view of the comment list
            this.viewComments = new app.DiscussionCommentListView({
                el: this.$commentsList,
                collection: this.collectionComments,
                parameters: {
                    fecha_discusion: this.model.get('fecha_discusion'),
                    unique_view: true,
                    dataFilter: {
                        'codigo_discucion': this.model.get('codigo_discucion')
                    }
                }
            });

            if( !this.collectionComments.length ){
                this.viewComments.render();
                this.viewComments.trigger('getdata');
                return;
            }
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
            url = document.url + this.attributes['origin']['url_origen'];
            return window.Misc.redirect(url);
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * hides discussion post
        */
        onHide: function (e) {
            e.preventDefault();

            var _this = this,
            	cancelConfirm = new app.ConfirmWindow({
            		model: this.model,
	                parameters: {
	                    template: _.template($("#discussion-confirm-hide-tpl").html() || ""),
	                    titleConfirm: "Eliminar Entrada"
	                }
	            });

            cancelConfirm.render();
        },

        /**
        * show user likes
        */
        onShowUserLikes: function (e) {
            e.preventDefault();

            // to render view user likes
            this.viewUserLikes = new window.app.UserLikesListView({
                attributes: {
                    'data-srcparams': this.model.get('srcparams')
                }
            });
            this.$modalBase.find('.content-modal').html( this.viewUserLikes.render().el );
            this.$modalBase.find('.content-modal').append( this.viewUserLikes.$wrapViewMore );

            this.$modalBase.foundation('reveal','open');
        },

        /**
        * Count the new commnet
        */
        countNewComment: function () {
            var count = parseInt( this.model.get('contador_comentarios_discucion') );
            count++;

            this.model.set( {'contador_comentarios_discucion': count} );
        },

        /**
        *  increment comments value
        */
        incrementComments: function (model, value) {
            this.$dataCountComments.html( value );
        },

        /**
        * Event for store a comment
        */
        onStoreComment: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            data.texto_comentario_discucion = window.Misc.stripTags(data.texto_comentario_discucion, 'a');
            data.texto_comentario_discucion = data.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_comentario_discucion = window.Misc.urlWrapLink(data.texto_comentario_discucion);

            this.collectionComments.trigger('store', data, e.target);
        },

        /**
        * render info Discussion Comments
        */
        renderDiscussionComments: function (model, value, opts) {

            this.$('#discussion-posts-wrap').html( this.templateComments(this.model.toJSON()) );
            this.ready();
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionCommentItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionCommentItemView = Backbone.View.extend({

        tagName: 'article',
        className: 'user-comment',
        template: _.template( ($('#comment-discussion-tpl').html() || '') ),
        events: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize : function(){
           
            //Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            //Initialize Reference to elements
            this.$containerMore = this.$('.container-more');

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 150});

            return this;
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (model, resp, opts) {

            var $formComment = this.$el.parents('.discussion-comments-box').find('.form-comment-discussion');

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';


            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true,
                'callback': (function (conf, re, $formReset) {
                    return function () {

                        if( !re.success )
                            window.Misc.showAlertBox( conf );

                        if( re.success ){
                            $formReset[0].reset();
                            $formReset.find(':submit').removeClass('disabled');
                        }
                    }
                })(this.configAlert, resp, $formComment)
            });
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionCommentListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionCommentListView = Backbone.View.extend({

        className: 'comments-discussion-list',
        templateBtnMore: _.template( ($('#btn-view-more-tpl').html() || '') ),
        events: {
        },
        parameters: {
           dataFilter: {
            codigo_discucion: '',
            unique_view: false
           }
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            _.bindAll(this, 'showMore');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({},this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$wrapViewMore = $( this.templateBtnMore() );
            this.$spinnerComments = $('<div>').attr('id','spinner-load-comments');

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'store', this.storeOne );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            // this.listenTo( this.collection, 'all', this.render);

            this.$wrapViewMore.on( 'click', '.btn-view-more', this.showMore);

            this.on('getdata', this.getFirstData);
            this.collection.setSorting('id_comentario', '1');
        },

        /*
        * Render View Element
        */
        render: function(){
            if(!this.parameters['unique_view']){
                this.$el.slideToggle('normal');
            }
            this.$el.parent().append( this.$wrapViewMore );
        },

        /**
        * Render view comment by model
        * @param Object commentDiscussionModel Model instance
        */
        addOne: function (commentDiscussionModel) {

            var view = new app.DiscussionCommentItemView({
                model: commentDiscussionModel
            });

            if( commentDiscussionModel.isNew() || commentDiscussionModel.changed.id_comentario !== undefined ) {
                //anteponer
                this.$el.prepend( view.render().el );
            }else{
                //adjuntar
                this.$el.append( view.render().el );
            }
        },

        /**
        * Render all view comment of the collection
        */
        addAll: function () {

            this.$el.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a forum comment
        * @param form element
        */
        storeOne: function ( data, form ) {
            this.collection.create( data, {patch:true, wait:true} );
            $(form).find(':submit').addClass('disabled');

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$elmSpinner = this.$wrapViewMore;

            if( target instanceof Backbone.Collection ){
                this.$spinnerComments.appendTo( this.$elmSpinner );
            }else{
                this.$spinnerComments.prependTo( this.$elmSpinner );
            }

            window.Misc.setSpinner( this.$elmSpinner );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {
            //complete process
            window.Misc.removeSpinner({
                'wrap': this.$elmSpinner,
                'direct': false,
                'callback': (function ($spinner) {
                    return function () {
                        $spinner.remove();
                    };
                })(this.$spinnerComments)
            });

            if( this.collection.state.currentPage >= this.collection.state.lastPage){
                this.$wrapViewMore.hide();
            }else{
                this.$wrapViewMore.show();
            }
        },

        /**
        * get reset data
        *
        */
        getFirstData: function  (dataFilter) {

            dataFilter || (dataFilter = {});

            _.extend(this.parameters.dataFilter, dataFilter);

            this.$wrapViewMore.hide();
            this.collection.getFirstPage( {reset:true, data: this.parameters.dataFilter} );
        },

        /**
        * Show more comments
        */
        showMore: function (e) {
            e.preventDefault();

            if( this.collection.hasNextPage() ){
                this.collection.getNextPage( {wait:true, data: this.parameters.dataFilter} );
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class DiscussionItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionItemView = Backbone.View.extend({

        tagName: 'article',
        className: 'discussion-post-box',
        template: _.template( ($('#discussion-item-tpl').html() || '') ),
        events: {
            'submit .form-comment-discussion': 'onStoreComment',
            // 'click .discussion-post-hide': 'onHide',
            'click .show-comment-field': 'onShowField'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes & references
            this.$wrapperPosts = $('#wrapper-posts-discussion');
            this.collectionComments = new app.DiscussionCommentsList();
            this.$modalBase = $('#modal-base-tp');

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, "change:contador_comentarios_discucion", this.incrementComments );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.collectionComments, 'add', this.countNewComment );
        },

        /*
        * Render View Element
        */
        render: function () {

            if( this.model.id === undefined || this.model.changed.contador_comentarios_discucion !== undefined )
                return this;

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) )

            this.$formComment = this.$('.form-comment-discussion');
            this.$commentsList = this.$('.comments-discussion-list');

            this.$dataCountComments = this.$('.data-count-comments');
            this.$containerMore = this.$('.container-more');

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 260});

            // to render view of the comment list
            this.viewComments = new window.app.DiscussionCommentListView({
                el: this.$commentsList,
                collection: this.collectionComments,
                parameters: {
                    dataFilter: {
                        'codigo_discucion': this.model.get('codigo_discucion')
                    }
                }
            });

            return this;
        },

        /**
        * Show comment field
        */
        onShowField: function (e) {

            e.preventDefault();

            this.showField();
            this.$formComment.find('.comment-discussion').focus();
        },
        /**
        * Show comments
        */
        showField: function () {

            this.$el.find('.discussion-comments-box').slideToggle(100);

            if( !this.collectionComments.length ){
                this.viewComments.render();
                this.viewComments.trigger('getdata');
                return;
            }

            this.viewComments.render();
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';


            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$wrapperPosts,
                'direct': false,
                'callback': (function (conf, re, $wrap) {
                    return function () {
                        $wrap.find('#spinner-load-posts').remove();

                        if( !re.success )
                            window.Misc.showAlertBox( conf );

                        if( re.success ){
                        	$wrap.find('#spinner-load-posts').remove();
                        }
                    }
                })(this.configAlert, resp, this.$wrapperPosts)
            });
        },

        /**
        * hides discussion post
        */
        onHide: function (e) {
            e.preventDefault();

            var _this = this,
            	cancelConfirm = new app.ConfirmWindow({
            		model: this.model,
	                parameters: {
	                    template: _.template($("#discussion-confirm-hide-tpl").html() || ""),
	                    titleConfirm: "Eliminar Entrada"
	                }
	            });

            cancelConfirm.render();
        },

        /**
        * Count the new commnet
        */
        countNewComment: function () {
            var count = parseInt( this.model.get('contador_comentarios_discucion') );
            count++;

            this.model.set( {'contador_comentarios_discucion': count} );
        },

        /**
        *  increment comments value
        */
        incrementComments: function (model, value) {
            this.$dataCountComments.html( value );
        },

        /**
        * Event for store a comment
        */
        onStoreComment: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            data.texto_comentario_discucion = window.Misc.stripTags(data.texto_comentario_discucion, 'a');
            data.texto_comentario_discucion = data.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_comentario_discucion = window.Misc.urlWrapLink(data.texto_comentario_discucion);

            this.collectionComments.trigger('store', data, e.target);
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionListView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionListView = Backbone.View.extend({

        el: '#wrapper-posts-discussion',
        templateBtnMore: _.template( ($('#btn-view-more-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
        	formDiscussion: '',
        	postsWrap: '#discussion-posts-wrap',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'showMore');

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes and references
            this.$wrapViewMore = $( this.templateBtnMore() );
            this.$postsWrap = this.$( this.parameters['postsWrap'] );

            this.$textDiscussion = this.$('#texto_discucion');
            this.$noResults = this.$('.no-results-filter');
            this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');
            this.pageOld = this.collection.state.currentPage;

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'store', this.storeOne );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'all', this.render);

            // customize events
            this.on('getdata', this.getFirstData);
            this.$wrapViewMore.on( 'click', '.btn-view-more', this.showMore);

            this.trigger('getdata');
        },

        /*
        * Render View Element
        */
        render: function(){

            if( this.collection.length )
                this.$noResults.css('display', 'none');

            this.$el.append( this.$wrapViewMore );

            // renference to elements
            this.$formDiscussion = this.$(this.parameters['formDiscussion']);

            // delegate events
            var delegatesEvents = {};
            delegatesEvents[ 'submit '+ this.parameters['formDiscussion'] ] = 'onStore';
            this.delegateEvents(delegatesEvents);

            return this;
        },

        /**
        * get reset data
        *
        */
        getFirstData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
			replace || (replace = false);

            this.$wrapViewMore.hide();

			if(replace) {
				this.parameters.dataFilter = dataFilter;
			}else{
				_.extend( this.parameters.dataFilter, dataFilter );
			}

			this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
			this.pageOld = this.collection.state.currentPage;
        },

        /**
        * Render view comment by model
        * @param Object discussionModel Model instance
        */
        addOne: function (discussionModel) {
            var view = new app.DiscussionItemView({
                model: discussionModel,
                parameters: {
                	//
                }
            });

            if( discussionModel.isNew() ) {
                this.$postsWrap.prepend( view.render().el );
            }else{
                this.$postsWrap.append( view.render().el );
            }
        },

        /**
        * Render all view comment of the collection
        */
        addAll: function () {

            this.$postsWrap.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a forum comment
        * @param form element
        */
        storeOne: function ( data ) {

            this.collection.create( data, {patch:true, wait:false} );
            // window.Misc.setSpinner( this.$formDiscussion );
        },

        /**
        * Store posts
        */
        onStore: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );


            // extend with data filters
            _.extend(data, this.parameters.dataFilter);

            data.texto_discucion = window.Misc.stripTags( data.texto_discucion, 'a' );
            data.texto_discucion = data.texto_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_discucion = window.Misc.urlWrapLink( data.texto_discucion );

            this.collection.trigger('store', data);
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            this.$elmSpinner = this.$wrapViewMore;

            if( target instanceof Backbone.Collection ){

                this.$spinnerPosts.appendTo( this.$elmSpinner );
            }else{

                this.$spinnerPosts.prependTo( this.$elmSpinner );
            }

            window.Misc.setSpinner( this.$elmSpinner );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( !target.length )
                this.$noResults.fadeIn('fast');

            // complete process
            window.Misc.removeSpinner({
                'wrap': this.$elmSpinner,
                'direct': false,
                'callback': (function ($formDiscussion, $elSpinner) {
                    return function () {
                        $formDiscussion.find( '[name="texto_discucion"]' ).val('');
                        $elSpinner.remove();
                    };
                })(this.$formDiscussion, this.$spinnerPosts)
            });

            if( this.collection.state.currentPage >= this.collection.state.lastPage){
                this.$wrapViewMore.hide();
            }else{
                this.$wrapViewMore.show();
            }
        },

        /**
        * Show more discussion program
        */
        showMore: function (e) {
            e.preventDefault();

            if( this.collection.hasNextPage() ){
                this.collection.getNextPage( {wait:true, data: this.parameters['dataFilter']} );
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class EditingView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EditingView = Backbone.View.extend({

        el: '#project-content',
        events: {
            'click .edit-field': 'onOpenEditForm'
        },
        parameters: {
            'viewProfile': null
        },
        renderTo: null,

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes
            this.editForms = {
                'form-textarea': {'nameView': 'textareaEditView', 'nameClassView': 'TextareaEditView', 'renderTo': '#edit-textarea-container .field-editing'},
                'form-select': {'nameView': 'selectEditView', 'nameClassView': 'SelectEditView', 'renderTo': '#edit-select-container .field-editing'},
                'form-datepicker': {'nameView': 'datepickerEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-datepicker-container .field-editing'},
                'form-number': {'nameView': 'numberEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-number-container .field-editing'},
                'form-text': {'nameView': 'textEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-text-container .field-editing'}
            };

            var _this = this;

            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            $(this.el).off('click', '.edit-field');
            this.delegateEvents({
                'click .edit-field': 'onOpenEditForm'
            });

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
        * open edit form
        */
        onOpenEditForm: function (e) {
            e.preventDefault();

            var nameFormTmpl = '',
                $editField = $(e.currentTarget),
                params = {
                    parameters: {}
                };

            if( $editField.data('edit-template') ) {
                nameFormTmpl = $editField.data('edit-template');
            }
            this.renderTo = $editField.data('edit-renderto');

            if( $editField.data('edit-attr') ) {
                params['parameters']['attrField'] = $editField.data('edit-attr');
            }

            if( $editField.data('edit-type') ) {
                params['parameters']['typeField'] = $editField.data('edit-type');
            }

            // switch form template
            this.swicthEditForm(nameFormTmpl, params);
        },

        /**
        * switch for edit forms
        * @param String nameForm
        */
        swicthEditForm: function (nameForm, params) {
            nameForm || (nameForm = '');
            params || (params = {});

            var _this = this;

            var toRenderView = {
                'form-textarea' : function() {
                    _this.renderViewToEdit('form-textarea', params);
                },

                'form-select' : function() {
                    _this.renderViewToEdit('form-select', params);
                },

                'form-datepicker' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'datepicker');
                    _this.renderViewToEdit('form-datepicker', params);
                },

                'form-number' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'number');
                    _this.renderViewToEdit('form-number', params);
                },

                'default' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'text');
                    _this.renderViewToEdit('form-text', params);
                }
            };

            if (toRenderView[nameForm]) {
                toRenderView[nameForm]();
            } else {
                toRenderView['default']();
            }
        },

        /**
        * to render edit view
        * @param String nameForm
        * @param Object params
        */
        renderViewToEdit: function (nameForm, params) {
            params || (params = {});

            var config = {
                model: this.model
            };
            _.extend( config, params );

            // if it exists form template
            if( this.editForms[nameForm] ) {

                if( this[this.editForms[nameForm].nameView] instanceof Backbone.View ){
                    this[this.editForms[nameForm].nameView].stopListening();
                    this[this.editForms[nameForm].nameView].undelegateEvents();
                }

                if( window.app[this.editForms[nameForm].nameClassView] !== undefined ) {

                    this[this.editForms[nameForm].nameView] = new window.app[this.editForms[nameForm].nameClassView]( config );
                    // set view inside container
                    if( this.renderTo ) {
                        this.$(this.renderTo).html( this[this.editForms[nameForm].nameView].render().el );
                        this.renderTo = null;

                    }else if( this.editForms[nameForm].renderTo ){
                        this.$(this.editForms[nameForm].renderTo).html( this[this.editForms[nameForm].nameView].render().el );
                    }else {
                        this[this.editForms[nameForm].nameView].render();
                    }

                    // render tags
                    if( typeof this[this.editForms[nameForm].nameView].renderTagsPost == 'function' )
                        this[this.editForms[nameForm].nameView].renderTagsPost();

                    if( typeof this[this.editForms[nameForm].nameView].renderImportTags == 'function' )
                        this[this.editForms[nameForm].nameView].renderImportTags();

                    // fire plugins
                    if( typeof window.initComponent.select2Trigger == 'function' && _.has($.fn, 'select2') ) {
                        window.initComponent.select2Trigger();
                    }

                    if( typeof window.initComponent.datepickerTrigger == 'function' ) {
                        window.initComponent.datepickerTrigger();
                    }

                    this.$(':input[data-inputmask]').inputmask();
                }
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class SelectEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.SelectEditView = Backbone.View.extend({

        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-select-field-tpl').html() || '') ),
		events: {
            'submit #form-edit-select-field': 'onEditForm',
            'change .edit-field-text': 'onEditForm',
            'keydown .edit-field-text': 'revertOnEscape'
		},
		parameters: {
            attrField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('#form-edit-select-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();

            var typeMessage, message;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            var data = window.Misc.formToJson( this.$formEdit );

            // if the value was not modified
            if( data[this.parameters.attrField] == this.model.get(this.parameters.attrField) && this.$formEdit.parsley().isValid() ){
                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {
                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

					window.Misc.showAlertBox({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        closeTime: 5000
                    });
                }});
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.find('options[value="'+ this.model.get(this.parameters.attrField) +'"]').attr('selected', true);
        }
	});

})(jQuery, this, this.document);

/**
* Class TextareaEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.TextareaEditView = Backbone.View.extend({

        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-textarea-field-tpl').html() || '') ),
		events: {
            'submit #form-edit-textarea-field': 'onEditForm',
            'blur .edit-field-text': 'onEditForm',
            'keydown .edit-field-text': 'revertOnEscape'
		},
		parameters: {
            attrField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('#form-edit-textarea-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();

            var typeMessage, message;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            var data = window.Misc.formToJson( this.$formEdit );

            // if the value was not modified
            if( window.Misc.trim(data[this.parameters.attrField]) == window.Misc.trim(this.model.get(this.parameters.attrField)) && this.$formEdit.parsley().isValid() ){

                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {

                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

					window.Misc.showAlertBox({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        closeTime: 5000
                    });
                }});

            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.val( this.model.get(this.parameters.attrField) );
            this.$editFieldTxt.trigger('autoresize');
        }
	});

})(jQuery, this, this.document);

/**
* Class TypeFieldEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.TypeFieldEditView = Backbone.View.extend({
        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-type-field-tpl').html() || '') ),
		events: {
            'submit .form-edit-type-field' : 'onEditForm',
            'keydown .edit-field-text'     : 'revertOnEscape'
		},
		parameters: {
            attrField: '',
			typeField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {
            this.setElement(this.el);

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // delegate events
            if( this.parameters.typeField == 'datepicker' ) {
                this.events['change .edit-field-text'] = 'onEditForm';
                this.events['apply.daterangepicker .edit-field-text'] = 'onEditForm';
            }
            if( this.parameters.typeField != 'datepicker' ) {
                this.events['blur .edit-field-text'] = 'onEditForm';
            }
            this.undelegateEvents();
            this.delegateEvents( this.events );

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;
            attributes['typeField'] = this.parameters.typeField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('.form-edit-type-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();

            var typeMessage, message;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            var data = window.Misc.formToJson( this.$formEdit );

            // if the value was not modified
            if( window.Misc.trim(data[this.parameters.attrField]) == window.Misc.trim(this.model.get(this.parameters.attrField)) && this.$formEdit.parsley().isValid() ){
                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {
                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

                    window.Misc.showAlertBox({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        closeTime: 5000
                    });
                }});
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.val( this.model.get(this.parameters.attrField) );
            this.$editFieldTxt.trigger('autoresize');
        }
	});

})(jQuery, this, this.document);

/**
* Class AssignmentDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#assigment-detail-tpl').html() || '') ),
        events: {
            'submit #form-assignment-list-jury': 'onAddJury',
            'focusout #email': 'onValidateEmail'
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.emailOld = '';
            this.assignmentList = new app.AssignmentList();
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            this.$("#error-email").css('display', 'none');

            // Initialize attributes
            this.$wrapperJury = this.$('#wrapper-assignment-jury');
            this.$formJury = this.$('#form-assignment-list-jury');
            this.$fldEmail = this.$('#email');

            // overwrite model id attribute
            if( this.model.changed.codigo_usuario !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_usuario';
                this.model.set({'codigo_usuario': this.model.get('codigo_usuario')},{'silent':true});
            }
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // instance of jury assignment view
            this.assignmentJuryListView = new app.AssignmentJuryListView({
                el: this.$wrapperJury,
                collection: this.assignmentList,
                parameters: {
                    asignacion_especialidad: this.model.get('asignacion_especialidad'),
                    codigo_registro_fase_usuario: this.model.get('codigo_registro_fase_usuario')
                }
            });

            this.assignmentJuryListView.render();
            this.assignmentList.fetch({ data: {'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * add jury to the assignment evaluation
        */
        onAddJury: function (e) {
            e.preventDefault();

            // evaluate the form using generic validaing
            if( !validator.checkAll($(e.target)) )
                return false;

            // validate email exits
            $.when( this.onValidateEmail() ).done(function (resp) {
                var data = window.Misc.formToJson(e.target);

                if(resp.success) this.assignmentList.trigger('store', data, $(e.target));
            }.bind(this));
        },

        /**
        * validate email
        */
        onValidateEmail: function (e) {

            var _this = this,
                $elField = e !== undefined ? $(e.currentTarget) : this.$('#email'),
                email = $elField.val(),
                sendData = {
                    'email': email
                };

            return this.validateEmail(sendData, function (respState, respAlert, resp) {

                window.Misc.removeSpinner({
                    'wrap': _this.$formJury,
                    'direct': true
                });

                if( !respState ){
                    validator.mark($elField, 'El email ingresado no existe');
                }else{
                    validator.unmark($elField);
                }

                this.emailOld = email;
            });
        },

        /**
        * validate E-mail of the team project
        * @param String email
        * @return Array | [Boolean, Object]
        */
        validateEmail: function (sendData, callback) {

            var _this = this,
                respReturn = true,
                configAlert = this.configAlert,
                _data = {
                    'email': ''
                };

            if( _.isObject(sendData) )
                _.extend(_data, sendData);

            if( window.Misc.isEmail(_data['email']) ) {

                window.Misc.setSpinner(_this.$formJury);
                return $.get(document.url + Route.route('usuario.valid.email'), _data, function (resp) {

                    if( resp.success !== undefined ) {

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                   (resp.message !== undefined ? resp.message : '')
                                   : resp.errors;

                        if( _.isObject(resp.errors) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var conf = {
                            'text': text,
                            'type': type
                        };

                        _.extend(configAlert, conf);

                        if (!resp.success) {

                            respReturn = false;
                        }
                    }

                    if( typeof callback == 'function' ){
                        callback.call(null, respReturn, configAlert, resp);
                    }
                });
            }
        },

        /*
        * clean fields View Element
        */
        cleanfields: function(){

            this.$('#email').val('');
            this.$('#codigo_usuario').val('');
        }
   });

})(jQuery, this, this.document);

/**
* Class AssignmentJuryItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#assignment-jury-item-tpl').html() || '') ),
        events: {
            'click .remove-jury': 'onRemove',
            'click .edit-jury': 'onEdit'
        },
        parameters: {
            asignacion_especialidad: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
             _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function () {

            if( this.model.id !== undefined ) {
                var attributes = this.model.toJSON();
                attributes.asignacion_especialidad = this.parameters.asignacion_especialidad

                this.$el.html( this.template(attributes) );
            }

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response server
        * @param Object res
        */
        responseServer: function ( model, resp, opts) {
            var _this = this;

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                txt = listError;
            }
            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){
                    new PNotify({
                        title: 'Procesando..',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"
                    });
                }else{
                   new PNotify({
                        title: 'Error!',
                        text: txt
                    });
                }
            }

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        },

        /**
        * Remove element
        */
        onRemove: function (e) {
            e.preventDefault();

            this.model.destroy({
                'processData': true,
                wait: true,
                patch: true,
                data: {
                    '_token': $('meta[name="csrf-token"]').attr('content'),
                    codigo_asignacion_jurado: this.model.get('codigo_asignacion_jurado'),
                    codigo_usuario: this.model.get('codigo_usuario')
                }
            });
        },

        /**
        * Edit element
        */
        onEdit: function (e) {

            e.preventDefault();
            var data = {};
            data.codigo_asignacion_jurado = this.model.get('codigo_asignacion_jurado');
            data.codigo_usuario = this.model.get('codigo_usuario');
            data.lugar_evaluacion = this.$('#lugar_evaluacion_'+this.model.get('codigo_asignacion_jurado')).val();
            data.fecha_evaluacion = this.$('#fecha_evaluacion_'+this.model.get('codigo_asignacion_jurado')).val();
            data.codigo_especialidad = this.$('#codigo_especialidad_'+this.model.get('codigo_asignacion_jurado')).val();

            this.model.save( data, {patch: true, wait:true} );
        }

    });

})(jQuery, this, this.document);


/**
* Class AssignmentJuryListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryListView = Backbone.View.extend({
        tagName: 'table',
        events: {
            //
        },
        parameters: {
            asignacion_especialidad: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.$formData = null;

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
                _this = this;

            // initialize reference to element
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * Render view comment by model
        * @param Object AssignmentModel Model instance
        */
        addOne: function (AssignmentModel) {
            var view = new app.AssignmentJuryItemView({
                model: AssignmentModel,
                parameters: {
                    asignacion_especialidad: this.parameters.asignacion_especialidad
                }
            });

            this.$el.find('tbody').append( view.render().el );

            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a assignment jury
        * @param form element
        */
        storeOne: function ( data, $formData ) {
            data || (data = {});

            var _this = this;

            if( $formData.length ) this.$formData = $formData;

            data['codigo_registro_fase_usuario'] = this.parameters['codigo_registro_fase_usuario'];
            this.collection.create(data, {patch:true, wait:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el.find('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                txt = listError;
            }

            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){

                    if( this.$formData ){
                        this.clearForm( this.$formData );
                    }
                }
            }

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
        * clean form
        * @param Object | jQuery $formReset
        */
        clearForm: function ($formReset) {

            $formReset[0].reset();
        }
   });

})(jQuery, this, this.document);






/**
* Class AssignmentListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentListView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#list-assignment-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'change .select-program': 'onProgram'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$assignmentsSearchTable = this.$('#evaluation-search-table');
            this.$searchordenpEntrepreneurship = this.$('#emprendimiento');
            this.$searchordenpProgram = this.$('#program');
            this.$searchordenpPhase = this.$('#phase');
            this.$searchordenNumber = this.$('#number_register');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.assignmentsSearchTable = this.$assignmentsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.asignacion.index') ),
                    data: function( data ) {
                        data.number_register = _this.$searchordenNumber.val();
                        data.emprendimiento = _this.$searchordenpEntrepreneurship.val();
                        data.program = _this.$searchordenpProgram.val();
                        data.phase = _this.$searchordenpPhase.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'nombre_convocatoria', name: 'nombre_convocatoria' },
                    { data: 'nombre_fase', name: 'nombre_fase' },
                    { data: 'codigo_registro', name: 'codigo_registro' },

                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [4],
                        orderable: false,
                        width: '5%',
                        searchable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('evaluacion.asignacion.show', {asignacion: full.codigo_registro})) + '" title="Ver" class="btn btn-default btn-xs text-center"><i class="fa fa-list-alt"></i></a>';
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.assignmentsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpEntrepreneurship.val('');
            this.$searchordenpProgram.val('');
            this.$searchordenpPhase.val('');
            this.$searchordenNumber.val('');

            this.assignmentsSearchTable.ajax.reload();
        },

        /**
        * on filter program
        */
        onProgram: function (e) {
            e.preventDefault();
            if($(e.currentTarget).val() != null){
                $.ajax({
                    data:{program: $(e.currentTarget).val() },
                    url: window.Misc.urlFull( Route.route('convocatoria.fase.index')),
                    type: 'get',
                    success: function (data) {
                        $('#phase').html('');
                        $('#phase').append($('<option></option>').text('Seleccione una fase').val(0));
                        //recorremos con el metodo each el objeto
                        $.each(data, function(i) {
                            console.log(i);
                            //Con los parametros que recibimos en nuestro objeto convocatoria creamos las opciones
                            $('#phase').append("<option value=\""+data[i].codigo_fase+"\">"+data[i].nombre_fase+"<\/option>");
                        });
                    }
                });
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class EvaluationDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#evaluation-detail-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            this.dataFilter = this.parameters.dataFilter;
            this.dataFilter.evaluation = this.model.get('codigo_evaluacion_emprendimiento');

            // Initialize attributes
            this.$evaluationsSearchTable = this.$('#evaluation-list-search-table');
            this.$searchordenpEntrepreneurship = this.$('#emprendimiento');
            this.$searchordenpEmail = this.$('#email');
            this.$searchordenpEvaluated = this.$('#evaluated');
            this.$searchordenNumber = this.$('#number_register');
            this.$searchordenpDateAssignment = this.$('#fecha_asignacion');
            this.$searchordenpDateEvaluation = this.$('#fecha_evaluacion');
            this.$searchordenSortby = this.$('#sortby');
            this.$searchordenScoring = this.$('#scoring');
            this.$searchordenSortby_2 = this.$('#sortby_2');
            this.$searchordenScoring_2 = this.$('#scoring_2');

            this.$formFilters = this.$('#form-assignment-filter');

            // overwrite model id attribute
            if( this.model.changed.codigo_evaluacion_emprendimiento !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_evaluacion_emprendimiento';
                this.model.set( {'codigo_evaluacion_emprendimiento': this.model.get('codigo_evaluacion_emprendimiento')}, {'silent':true} );
                // reference to views
                this.referenceViews();
            }
            // this.clear();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.evaluationsSearchTable = this.$evaluationsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.asignacion.index') ),
                    data: function( data ) {
                        data.evaluation = _this.model.get('codigo_evaluacion_emprendimiento');
                        data.emprendimiento = _this.$searchordenpEntrepreneurship.val();
                        data.email = _this.$searchordenpEmail.val();
                        data.evaluated = _this.$searchordenpEvaluated.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.fecha_asignacion = _this.$searchordenpDateAssignment.val();
                        data.fecha_evaluacion = _this.$searchordenpDateEvaluation.val();
                        data.sortby = _this.$searchordenSortby.val();
                        data.scoring = _this.$searchordenScoring.val();
                        data.sortby_2 = _this.$searchordenSortby_2.val();
                        data.scoring_2 = _this.$searchordenScoring_2.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario_proyecto', name: 'nombre_usuario_proyecto' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'fecha_asignacion_jurado', name: 'fecha_asignacion_jurado' },
                    { data: 'fecha_resultado_evaluacion', name: 'fecha_resultado_evaluacion' },
                    { data: 'puntaje_total_eval_emprendi', name: 'puntaje_total_eval_emprendi' }
                ],
                order: [
                    [ 5, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.correo_electronico;
                        }
                    },
                    {
                        targets: 3,
                        visible: false
                    },
                    {
                        targets: [4],
                        width: '10%'
                    },
                    {
                        targets: [5,6],
                        width: '10%'
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.evaluation == true ) {
                        $(row).css( {"color":"#3FC1A5"} );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.evaluationsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpEntrepreneurship.val('');
            this.$searchordenpEmail.val('');
            this.$searchordenpEvaluated.val('');
            this.$searchordenpDateAssignment.val('');
            this.$searchordenpDateEvaluation.val('');
            this.$searchordenNumber.val('');
            this.$searchordenSortby.val('');
            this.$searchordenScoring.val('');
            this.$searchordenSortby_2.val('');
            this.$searchordenScoring_2.val('');

            this.evaluationsSearchTable.ajax.reload();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            data.evaluation = this.model.get('codigo_evaluacion_emprendimiento');
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'evaluacion.asignacion.exportar', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class EvaluationListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationListView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#list-evaluation-tpl').html() || '') ),
        events: {
            // 'click .btn-search': 'search',
            // 'click .btn-clear': 'clear'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$evaluationsSearchTable = this.$('#evaluations-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.evaluationsSearchTable = this.$evaluationsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.index') ),
                    data: function( data ) {
                        //
                    }
                },
                columns: [
                    { data: 'nombre_convocatoria', name: 'nombre_convocatoria' },
                    { data: 'nombre_evaluacion_emprendimiento', name: 'nombre_evaluacion_emprendimiento' },
                    { data: 'contador_asignados', name: 'contador_asignados' },
                    { data: 'contador_evaluados', name: 'contador_evaluados' },
                    { data: 'pendientes', name: 'pendientes' },

                ],
                order: [
                    [ 1, 'desc' ], [ 2, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [0],
                        width: '30%',
                        searchable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull( Route.route('evaluacion.show', {evaluacion: full.codigo_evaluacion_emprendimiento }) )  +'">' + data + '</a>';

                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();

            this.evaluationsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.evaluationsSearchTable.ajax.reload();
        }
   });

})(jQuery, this, this.document);

/**
* Class BaseMenuView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function  ($, window, document, undefined) {

    app.BaseMenuView = Backbone.View.extend({

        el: '#menu-content',
        template: _.template( ($('#menu-list-tpl').html() || '') ),
        events: {
        },

        /**
        * Constructor Method
        */
        initialize: function ( ) {
            // Init Attributes
            this.menuList = new app.MenuList();
            this.menuSitemapList = new app.MenuList();
        },

        /*
        * Render View Element
        */
        render: function () {

            // Initialize Attributes
            var attributes = {};
            this.$el.html( this.template(attributes) );

          // reference to views
            this.referenceViews();
        }, 

        /**
        * reference to views
        */
        referenceViews: function () {

            if( this.menuPlatformListView instanceof Backbone.View ) {
                this.menuPlatformListView.stopListening();
                this.menuPlatformListView.undelegateEvents();
            } 

            // Intance and get Data of Menu Platform list view
            this.menuPlatformListView = new app.MenuPlatformListView( {
                collection: this.menuList,
                parameters: {
                    dataFilter: {} 
               }
            } );
            this.menuPlatformListView.render();
            this.menuPlatformListView.trigger('getdata');
            this.menuList.fetch( {data: {'type': 2}, reset:true} );


            // if( this.menuSitemapListView instanceof Backbone.View ) {
            //     this.menuSitemapListView.stopListening();
            //     this.menuSitemapListView.undelegateEvents();
            // } 

            // // Intance and get Data of Menu Platform list view
            // this.menuSitemapListView = new app.MenuSitemapListView( {
            //     collection: this.menuSitemapList,
            //     parameters: {
            //         dataFilter: {} 
            //    }
            // } );
            // this.menuSitemapListView.render();
            // this.menuSitemapListView.trigger('getdata');
            // this.menuSitemapList.fetch({data: {'type': 3}, reset:true});
        }

    });

})(jQuery, this, this.document);

/**
* Class MenuHideView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MenuHideView = Backbone.View.extend({

        el: '#menu-content',
        template: _.template( ($('#menu-confirm-hide-tpl').html() || '') ),
        parameters: {
            'titleConfirm': 'Eliminar Menu'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');   
            // Init Attributes
        },

        /*
        * Render View Element
        */
        render: function() {
            _this = this;
            var attributes = {};
            this.$el.find('.content-modal').html( this.template(attributes) );

            // Change modal title
            this.$el.find('.inner-title-modal').html( this.parameters['titleConfirm'] );
            this.$el.modal('show');
            // delegate events
            $(this.el).off();
            this.delegateEvents({
                'click .confirm-action': 'onConfirm'
            });
     
                (new PNotify({
                    title: 'Eliminar Menu',
                    text: this.template(attributes),
                    icon: 'glyphicon glyphicon-question-sign',
                    hide: false,
                    confirm: {
                        confirm: true,
                        // buttons:[{
                        //     text: "Confirmar", 
                        //     addClass: "confirm-action", 
                        //     // promptTrigger: true, 
                        //     click: function(){ 
                        //         this.onConfirm()
                        //     }
                        // },{
                        //    text: "Cancelar",
                        //    // addClass: "", 
                        //    click: function(notice){ 
                        //    notice.remove(); 
                        //    // notice.removeAll();
                        //    // notice.get().trigger("pnotify.cancel", notice); 
                        //     }
                        // }]
                        buttons:[{
                            text: "Ok", 
                            addClass: "", 
                            promptTrigger: true, 
                            click: function(notice){ 
                                alert('coso');
                                // this.onConfirm();
                                notice.remove(); 
                                // notice.get().trigger("pnotify.confirm", [notice, value]); 
                            }
                            },{
                                text: "Cancel", 
                                addClass: "", 
                                click: function(notice){ 
                                notice.remove(); 
                                notice.get().trigger("pnotify.cancel", notice); }
                        }]
                    },
                    buttons: {
                        closer: false,
                        sticker: false
                    },
                    history: {
                        history: false
                    },
                    addclass: 'stack-modal',
                    stack: {'dir1': 'down', 'dir2': 'right', 'modal': false}
                })).get().on('pnotify.confirm', function() {
                    //
                }).on('pnotify.cancel', function() {
                     notice.pnotify_remove();
                });


            return this;
        },

        /**
        * Menu cancel hide
        */
        onCancel: function (e) {
            e.preventDefault();
            // console.log( 'cancel' );
            // this.$el.modal('hide');
        },

        /**
        * Menu confirm hide
        */
        onConfirm: function (e) {
            e.preventDefault();
            this.$el.modal('hide');
            this.model.destroy({
                processData: true,
                wait: true,
                data: {
                    '_token': $('meta[name="csrf-token"]').attr('content') 
                }
            });
        }
   });

})(jQuery, this, this.document);
/**
* Class MenuPlatformItemView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

 	app.MenuPlatformItemView = Backbone.View.extend({
        template: _.template( ($('#menu-item-list-tpl').html() || '') ),
        events: {
            'click .menu-post-hide': 'onHide'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            //Init Attributes
            this.confirmHide = new app.MenuHideView({ model:this.model });

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            // this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
        },


        /*
        * Render View Element
        */
        render: function(){

            //Init Attributes
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$el );
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * hides item menu
        */
        onHide: function (e) {
            e.preventDefault();  
            this.confirmHide.render();
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';

            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            this.$el.find('#spinner-load-posts').remove();
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
            if( resp.success !== undefined ){
                if( resp.success ){
                    this.remove();
                }else if(!resp.success){
                    new PNotify({
                        title: "ADVERTENCIA",
                        type: "info",
                        text: this.configAlert.text,
                        addclass: 'dark',
                        styling: 'bootstrap3',
                        hide: true,
                        mobile: {
                            swipe_dismiss: false
                        }
                    });
                }
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class MenuPlatformListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MenuPlatformListView = Backbone.View.extend({

        el: '#menu-content',
        attributes: {
           // 
        },
        events: {

        },

        /**
        * Constructor Method
        */
        initialize : function(){
            // Init Attributes

            
            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render );
        },

        /*
        * Render View Element
        */
        render: function(){
            
            // Init Attributes
            this.$menuplatform = this.$('#menu-list-platform');
            this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');

            return this;
        },

        /**
        * Render view menu platform model
        * @param Object menuModel Model instance
        */
        addOne: function (menuModel) {
            var view = new app.MenuPlatformItemView({
                model: menuModel, 
                attributes: {}
            });

            this.$menuplatform.append( view.render().el );
        },

        /**
        * Render all view category of the collection
        */
        addAll: function () {
            this.$menuplatform.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$spinnerPosts );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }

   });

})(jQuery, this, this.document);

/**
* Class MenuSitemapItemView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

 	app.MenuSitemapItemView = Backbone.View.extend({

        tagName: 'dd',
        className: 'accordion-navigation-theme',
        template: _.template( ($('#menu-item-sitemap-list-tpl').html() || '') ),

        /*
        * Render View Element
        */
        render: function(){

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            //Init Attributes
            return this;
        }

    });

})(jQuery, this, this.document);

/**
* Class MenuSitemapListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MenuSitemapListView = Backbone.View.extend({

        el: '#menu-content',
        attributes: {
           // 
        },
        events: {

        },

        /**
        * Constructor Method
        */
        initialize : function(){
            // Init Attributes

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render );

        },

        /*
        * Render View Element
        */
        render: function(){
            // Init Attributes
            this.$menusitemap = this.$('#menu-list-sitemap');

            return this;
        },

        /**
        * Render view menu platform model
        * @param Object menuModel Model instance
        */
        addOne: function (menuModel) {
            var view = new app.MenuSitemapItemView({
                model: menuModel,
                attributes: {}
            });

            this.$menusitemap.append( view.render().el );
        },

        /**
        * Render all view category of the collection
        */
        addAll: function () {
            this.$menusitemap.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }

   });

})(jQuery, this, this.document);

/**
* Class AgreementView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AgreementView = Backbone.View.extend({

        el: '#marketplaces-content',
        template: _.template( ($('#marketplace-agreement-tpl').html() || '') ),
        templateShow: _.template( ($('#marketplace-agreement-show-tpl').html() || '') ),
        events: {
            'click .btn-change': 'onConfirm',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.discussionList = new app.DiscussionSaleAgreementList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            // render
            this.$el.html( this.template({ }) );

            // references
            this.$wrapperDiscussion = this.$('#wrapper-sale-agreement-discussion');
            this.$wrapperAgreement = this.$('#wrapper-render-agreement');

            // instance to discussion
            this.discussionListView = new app.DiscussionListView({
                el: this.$wrapperDiscussion,
                collection: this.discussionList,
                parameters: {
                    formDiscussion: '#form-discussion-sale-greement',
                    dataFilter: {
                        'codigo_acuerdo_compra' : this.model.get('codigo_acuerdo_compra')
                    }
                }
            });

            // reference to views
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            if(this.model.get('codigo_estado') == window._tp.getStateAgreement['confirmed'] || this.model.get('codigo_estado') == window._tp.getStateAgreement['active'] ) {
                var attributes = this.model.toJSON();
                attributes.dataFilter = this.parameters['dataFilter'];

                this.$wrapperAgreement.html( this.templateShow(attributes) );
            }else{
                // undelegate events
                if ( this.agreementEditView instanceof Backbone.View ){
                    this.agreementEditView.stopListening();
                    this.agreementEditView.undelegateEvents();
                }

                this.agreementEditView = new app.EditSaleAgreementView({
                    model: this.model
                });

                this.agreementEditView.render();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * Notification Close Confirm
        */
        onConfirm: function (e) {

            e.preventDefault();

            var _this = this;

            (new PNotify({
                title: 'Confirmación',
                text: '¿Estas seguro de confirmar este acuerdo?',
                icon: 'glyphicon glyphicon-question-sign',
                type: "info",
                hide: false,
                addclass: 'dark',
                confirm: {
                    confirm: true
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal dark',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false}
            })).get().on('pnotify.confirm', function() {
                _this.onChangeState(e);
            }).on('pnotify.cancel', function() {
                //
            });
        },

        /**
        * onChangeState
        */
        onChangeState: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target )
            data.codigo_acuerdo_compra = this.model.get('codigo_acuerdo_compra');
            this.model.save( data, {patch: true, wait: true} );
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentDetailView = Backbone.View.extend({
        el: '#marketplace-assignment-content',
        events: {
            'submit #form-assignment-marketplace-member': 'onAddAssignment',
            'focusout #email': 'onValidateEmail'
        },
        parameters: {
            codigo_registro_fase: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.emailOld = '';
            this.assignmentList = new app.MarketplaceAssignmentList();
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.$wrapperAssignments = this.$('#wrapper-assignment-members');
            this.$formAssignment = this.$('#form-assignment-marketplace-member');
            this.$fldEmail = this.$('#email');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // instance of member assignment view
            this.assignmentListView = new app.MarketplaceAssignmentListView({
                el: this.$wrapperAssignments,
                collection: this.assignmentList,
                parameters: {
                    codigo_registro_fase: this.parameters['codigo_registro_fase']
                }
            });
            this.assignmentListView.render();
            this.assignmentList.fetch({ data: {'codigo_registro_fase': this.parameters['codigo_registro_fase']}, reset:true });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * add member to the assignment marketplace
        */
        onAddAssignment: function (e) {
            e.preventDefault();

            // evaluate the form using generic validaing
            if( !validator.checkAll($(e.target)) )
                return false;

            // validate email exits
            $.when( this.onValidateEmail() ).done(function (resp) {

                var data = window.Misc.formToJson(e.target);
                data['codigo_usuario'] = resp.codigo_usuario;

                if(resp.success) this.assignmentList.trigger('store', data, $(e.target));
            }.bind(this));
        },

        /**
        * validate email
        */
        onValidateEmail: function (e) {

            var _this = this,
                $elField = e !== undefined ? $(e.currentTarget) : this.$('#email'),
                email = $elField.val(),
                sendData = {
                    'email': email
                };

            return this.validateEmail(sendData, function (respState, respAlert, resp) {

                window.Misc.removeSpinner({
                    'wrap': _this.$formAssignment,
                    'direct': true
                });

                if( !respState ){
                    validator.mark($elField, 'El email ingresado no se encuentra registrado');
                }else{
                    validator.unmark($elField);
                }

                this.emailOld = email;
            });
        },

        /**
        * validate E-mail of the team project
        * @param sendData Object, email
        * @param callback Function
        * @return Array | [Boolean, Object]
        */
        validateEmail: function (sendData, callback) {

            var _this = this,
                respReturn = true,
                configAlert = this.configAlert,
                _data = {
                    'email': ''
                };

            if( _.isObject(sendData) )
                _.extend(_data, sendData);

            if( window.Misc.isEmail(_data['email']) ) {

                window.Misc.setSpinner(_this.$formAssignment);
                return $.get(document.url + Route.route('usuario.valid.email'), _data, function (resp) {

                    if( resp.success !== undefined ) {

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                   (resp.message !== undefined ? resp.message : '')
                                   : resp.errors;

                        if( _.isObject(resp.errors) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var conf = {
                            'text': text,
                            'type': type
                        };
                        _.extend(configAlert, conf);

                        if (!resp.success) {

                            respReturn = false;
                        }
                    }

                    if( typeof callback == 'function' ){
                        callback.call(null, respReturn, configAlert, resp);
                    }
                });
            }
        },

        /*
        * clean fields View Element
        */
        cleanfields: function(){

            this.$('#email').val('');
            this.$('#codigo_usuario').val('');
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentListView = Backbone.View.extend({
        tagName: 'table',
        events: {
            //
        },
        parameters: {
            codigo_registro_fase: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.$formData = null;
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            // initialize reference to element
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
        },

        /**
        * Render view comment by model
        * @param Object assignmentModel Model instance
        */
        addOne: function (assignmentModel, collection, opts) {
            if( _.isUndefined(assignmentModel.id) )
                return;

            var view = new app.MarketplaceAssignmentMemberView({
                model: assignmentModel
            });

            this.$el.find('tbody').append( view.render().el );
            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {
            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a assignment jury
        * @param form element
        */
        storeOne: function ( data, $formData ) {
            data || (data = {});

            var _this = this;

            data['codigo_registro_fase_usuario'] = this.parameters['codigo_registro_fase'];

            if( $formData.length ) this.$formData = $formData;

            this.collection.create(data, {patch:true, wait:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);

                    if( this.$formData ){
                        this.clearForm( this.$formData );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /**
        * clean form
        * @param Object | jQuery $formReset
        */
        clearForm: function ($formReset) {

            $formReset[0].reset();
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentMemberView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentMemberView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#marketplace-assignment-member-tpl').html() || '') ),
        events: {
            'click .remove-member': 'onRemove'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // initialize attributes

            // Events listeners
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            // references to elements

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * remove item and send a request to the server
        */
        onRemove: function (e) {
            e.preventDefault();

            var deleteConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template( ($('#msg-confirm-remove-member-tpl').html() || '') ),
                    titleConfirm: '¡Quitar integrante!',
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });
                        }
                    }
                }
            });
            deleteConfirm.render();
        }
    });

})(jQuery, this, this.document)

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentsView = Backbone.View.extend({
        el: '#marketplace-assignment-content',
        // template: _.template(),
        events: {
            'submit #form-assignments-members-filter': 'onFilter',
            'click .btn-clear-filter': 'onClearFilter'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // Initialize attributes
        },

        /*
        * Render View Element
        */
        render: function () {
            // references to elements
            this.$assignmentsTable = this.$('#assignments-marketplace-table');
            this.$formFilter = this.$('#form-assignments-members-filter');

            // get references to views
            this.referenceViews();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var _this = this;

            this.gridAssignments = this.$assignmentsTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = window._tp.getProgram['invitation_entrepreneurs'];
                        data.phase = window._tp.getPhases['three_challenge'];
                        data.number_register = _this.$formFilter.find('#number_register').val();
                        data.emprendimiento = _this.$formFilter.find('#emprendimiento').val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 3,
                        width: '10%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull(Route.route('marketplace.asignaciones.show', {asignaciones:full.codigo_registro_fase})) +'" title="Asignar integrantes" class="btn btn-default btn-xs" data-turn="false"><i class="fa fa-file-text-o"></i></a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        onFilter: function(e) {
            e.preventDefault();

            this.gridAssignments.ajax.reload();
        },

        onClearFilter: function(e) {
            e.preventDefault();

            // reset inputs
            this.$formFilter.find(':input').not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('');
            this.$formFilter[0].reset();

            this.gridAssignments.ajax.reload();
        }
    });

})(jQuery, this, this.document);

/**
* Class AgreementView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceEvaluationView = Backbone.View.extend({

        el: '#marketplaces-evaluation-content',
        template: _.template( ($('#marketplace-evaluation-tpl').html() || '') ),
        events: {
            'submit #form-create-eval-purchase': 'onStore'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // Init Attribute
            this.$wrapperForm = this.$('#wrapper-form-evaluation');

            // Events Listener
            this.listenTo( this.model, 'change:itemsevaluacion', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            this.$wrapperForm.html( this.template(attributes) );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$wrapperForm );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$wrapperForm,
                'direct': true
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){
                var listError = '<ul>';
                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';
                txt = listError;
            }

            //complete proccess
            if( !_.isUndefined(resp.success) ){
                if( resp.success ){
                    new PNotify({
                        title: 'La evaluación ha sido modificada exitosamente!!!',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"
                    });
                }else{
                   new PNotify({
                        title: 'Error',
                        text: txt
                    });
                }
            }
        },

        /**
        * onStore
        */
        onStore: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true} );
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceListView = Backbone.View.extend({
        el: '#marketplaces-content',
        template: _.template( ($('#marketplace-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#active-confirm-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport',
            'click .active-product': 'onConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$productsSearchTable = this.$('#products-search-table');
            this.$searchordenpCategory = this.$('#category');
            this.$searchordenpNameProduct = this.$('#name_product');
            this.$searchordenpState = this.$('#state');
            this.$formFilters = this.$('#form-product-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.productsSearchTable = this.$productsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('marketplace.index') ),
                    data: function( data ) {
                        data.category = _this.$searchordenpCategory.val();
                        data.name_product = _this.$searchordenpNameProduct.val();
                        data.state = _this.$searchordenpState.val();
                    }
                },
                columns: [
                    { data: 'nombre_producto', name: 'nombre_producto' },
                    { data: 'nombre_categoria_producto', name: 'nombre_categoria_producto' },
                    { data: 'nombre_estado', name: 'nombre_estado' }

                ],
                order: [
                    [ 1, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            if( full.codigo_estado == window._tp.getState['review'] ) {
                                return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto" style="color:#C9302C">'+full.nombre_producto+'</a>';

                            }if(full.codigo_estado == window._tp.getState['active']){
                                return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto">'+full.nombre_producto+'</a>';
                            }else{
                                return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto">'+full.nombre_producto+'</a>';
                            }
                        }
                    },
                    {
                        targets: 2,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            if( full.codigo_estado == window._tp.getState['review'] ) {
                                return '<a title="Activar producto" data-register="'+ full.codigo_producto +'" class="btn btn-default btn-xs active-product"><i class="glyphicon glyphicon-remove red"></i></a>';
                            }else {
                                return full.nombre_estado;
                            }
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['review'] ) {
                        $(row).css( {"color":"#C9302C"} );
                    }if(data.codigo_estado == window._tp.getState['active']){
                        $(row).css( {"color":"#3FC1A5"} );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.productsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpCategory.val('');
            this.$searchordenpNameProduct.val('');
            this.$searchordenpState.val('');

            this.productsSearchTable.ajax.reload();
        },

        /**
        * confirm turn
        */
        onConfirm: function (e) {
            e.preventDefault();

            this.productModel = new app.ProductModel();

            var _this = this,
                data = {
                    codigo_producto: $(e.currentTarget).data('register')
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.productModel,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.productModel.save( data, {patch: true, wait:true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                _.extend(_this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( _.extend({title:'Estado...'}, _this.configAlert) );
                                        _this.productsSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( _.extend({title:'Error!'}, _this.configAlert) );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {

            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'marketplace.exportar', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceTransactionListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceTransactionListView = Backbone.View.extend({

        el: '#marketplaces-content',
        template: _.template( ($('#transactions-list-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$productsSearchTable = this.$('#transactions-search-table');
            this.$searchordenpCategory = this.$('#category');
            this.$searchordenpNameProduct = this.$('#name_product');
            this.$searchordenpState = this.$('#state');
            this.$searchordenpStatePurchase = this.$('#state_purchase');
            this.$searchordenNumber = this.$('#number_register');

            this.$formFilters = this.$('#form-transactions-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.productsSearchTable = this.$productsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('marketplace.transacciones.index') ),
                    data: function( data ) {
                        data.number_register = _this.$searchordenNumber.val();
                        data.category = _this.$searchordenpCategory.val();
                        data.name_product = _this.$searchordenpNameProduct.val();
                        data.state = _this.$searchordenpState.val();
                        data.state_purchase = _this.$searchordenpStatePurchase.val();
                        data.datatables = true;
                    }
                },
                columns: [
                    { data: 'codigo_compra', name: 'codigo_compra' },
                    { data: 'nombre_comprador', name: 'nombre_comprador' },
                    { data: 'nombre_vendedor', name: 'nombre_vendedor' },
                    { data: 'nombre_producto', name: 'nombre_producto' },
                    { data: 'state_purchase', name: 'state_purchase' },
                    { data: 'state_agreement_name', name: 'state_agreement_name', 'defaultContent': '' },
                    { data: 'codigo_acuerdo_compra', name: 'codigo_acuerdo_compra' },

                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        className: 'text-capitalize',
                        targets: [1],
                        render: function (data, type, full, row) {
                            return data.toLowerCase() + ' <br> ' + full.buyer_entity_name;
                        }
                    },
                    {
                        className: 'text-capitalize',
                        targets: [2],
                        render: function ( data, type, full, row ) {
                            return data.toLowerCase() + ' <br>' + full.entity_name;
                        }
                    },
                    {
                        targets: [3],
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.nombre_categoria_producto;
                        }
                    },
                    {
                        className: 'text-capitalize',
                        targets: [4],
                        render: function (data, type, full, row) {
                            return data.toLowerCase();
                        }
                    },
                    {
                        className: 'text-capitalize',
                        targets: [5],
                        render: function (data, type, full, row) {
                            if(!_.isNull(data)){
                                return data.toLowerCase();
                            }
                        }
                    },
                    {
                        targets: [6],
                        orderable: false,
                        width: '63px',
                        render: function ( data, type, full, row ) {
                            if(full.codigo_acuerdo_compra !== null){
                                var rutaHtml = "";

                                rutaHtml += '<a href="' + window.Misc.urlFull(Route.route('marketplace.transacciones.acuerdo.show', {'acuerdo': full.codigo_acuerdo_compra})) + '" title="Acuerdo" class="btn btn-default btn-xs"><i class="fa fa-file-text-o"></i></a>';

                                return rutaHtml += '<a href="' + window.Misc.urlFull(Route.route('marketplace.transacciones.evaluacion.show', {'evaluacion': full.codigo_compra})) + '" title="Evaluación" class="btn btn-default btn-xs"><i class="fa fa-file-text"></i></a>';
                            }else{
                                return '';
                            }
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.state_agreement == window._tp.getStateAgreement['confirm'] || data.state_agreement == window._tp.getStateAgreement['correction'] ) {
                        $(row).css( {"color":"#C9302C"} );
                    }
                    if(data.state_agreement == window._tp.getStateAgreement['confirmed']){
                        $(row).css( {"color":"#3FC1A5"} );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.productsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpCategory.val('');
            this.$searchordenpNameProduct.val('');
            this.$searchordenpState.val('');
            this.$searchordenNumber.val('');
            this.$searchordenpStatePurchase.val('');

            this.productsSearchTable.ajax.reload();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {

            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'marketplace.transacciones.exportar', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceVoucherDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVoucherDetailView = Backbone.View.extend({
        el: '#marketplace-voucher-content',
        template: _.template( ($('#marketplace-voucher-tpl').html() || '') ),
        events: {
        },
        parameters: {
            codigo_compra: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.voucherList = new app.PurchasesList();
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.$wrapperVouchers = this.$('#wrapper-voucher-detail');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // instance of voucher view
            this.voucherListView = new app.MarketplaceVoucherListView({
                el: this.$wrapperVouchers,
                collection: this.voucherList,
                parameters: {
                    codigo_compra: this.parameters['codigo_compra']
                }
            });
            this.voucherListView.render();
            this.voucherList.fetch({data: {voucher : this.parameters['codigo_detalle_voucher']},reset:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVoucherListView = Backbone.View.extend({
        tagName: 'table',
        events: {
        },
        parameters: {
            codigo_compra: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.$formData = null;
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            // initialize reference to element
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
        },

        /**
        * Render view comment by model
        * @param Object assignmentModel Model instance
        */
        addOne: function (voucherModel, collection, opts) {

            var view = new app.MarketplaceVoucherPurchaseView({
                model: voucherModel
            });

            this.$el.find('tbody').append( view.render().el );
            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {
            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },


        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);

                    if( this.$formData ){
                        this.clearForm( this.$formData );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentMemberView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVoucherPurchaseView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#marketplace-voucher-purchase-tpl').html() || '') ),
        events: {
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // initialize attributes

            // Events listeners
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            // references to elements

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        }
    });

})(jQuery, this, this.document)

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVouchersView = Backbone.View.extend({
        el: '#marketplace-voucher-content',
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);
        },

        /*
        * Render View Element
        */
        render: function () {
            // references to elements
            this.$vouchersTable = this.$('#vouchers-marketplace-table');

            this.getUserMail = this.$('#correo_electronico');
            this.getEmprendimiento = this.$('#emprendimiento');

            // get references to views
            this.referenceViews();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var _this = this;

            this.gridVouchers = this.$vouchersTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('marketplace.vouchers.index') ),
                    data: function( data ) {
                        data.correo_electronico = _this.getUserMail.val();
                        data.emprendimiento     = _this.getEmprendimiento.val();
                    }
                },
                columns: [
                    { data: 'codigo_detalle_voucher',   name: 'codigo_detalle_voucher' },
                    { data: 'nombre_usuario',           name: 'nombre_usuario' },
                    { data: 'correo_electronico',       name: 'correo_electronico' },
                    { data: 'nombre_emprendimiento',    name: 'nombre_emprendimiento' },
                    { data: 'valor_detalle_voucher',    name: 'valor_detalle_voucher' },
                    { data: 'saldo_detalle_voucher',    name: 'saldo_detalle_voucher' },
                    { data: 'estado',                   name: 'estado' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('marketplace.vouchers.show', {vouchers: full.codigo_detalle_voucher }) )  + '" title="Ver compra">'+full.codigo_detalle_voucher+'</a>';
                        }
                    },
                    {
                        targets: 4,
                        render: function ( data, type, full, row ) {
                            return window.copCurrencyF.to(parseFloat(full.valor_detalle_voucher));
                        }
                    },
                    {
                        targets: 5,
                        render: function ( data, type, full, row ) {
                            return window.copCurrencyF.to(parseFloat(full.saldo_detalle_voucher));
                        }
                    },
                    {
                        // targets: 3,
                        width: '10%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        search: function(e) {
            e.preventDefault();

            this.gridVouchers.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.getUserMail.val('');
            this.getEmprendimiento.val('');
            this.gridVouchers.ajax.reload();
        }

    });

})(jQuery, this, this.document);

/**
* Class CategoryProductItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoryProductItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#category-product-item-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) )

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        }

    });

})(jQuery, this, this.document);

/**
* Class CategoryProductListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoryProductListView = Backbone.View.extend({

        tagName: 'ul',
        events: {
            'change .valid-checkbox': 'onValidCheck',
            'ifChecked .valid-checkbox': 'onValidCheck'
        },
        parameters: {
            //dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            // Events Listener

            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render );

        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
            _this = this;

            // initialize reference
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Render view comment by model
        * @param Object CategoryProductModel Model instance
        */
        addOne: function (CategoryProductModel) {

            var view = new app.CategoryProductItemView({
                model: CategoryProductModel,
                parameters: {
                    dataFilter: this.parameters.dataFilter
                }
            });

            this.$el.find('tbody').append( view.render().el );

            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' && _.has($.fn, 'iCheck'))
            window.initComponent.icheckTrigger();
        },

        /**
        * Render all view participant of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            window.Misc.removeSpinner({
                'wrap': this.$('table'),
                'direct': false
            });
        },

        /*
        * validate check multiples
        */
        onValidCheck: function (e) {
            var $elCheck = $(e.target);
            if ( $('.valid-checkbox:checked').length > 3 ) {

                if( $elCheck.data('iCheck') != undefined ) {
                    setTimeout(function(){ $elCheck.iCheck('uncheck'); }, 1);

                    return;
                }

                $elCheck.prop('checked', false);
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class ProgramCommitmentView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramCommitmentView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-commitment-tpl').html() || '') ),
        templateConfirm: _.template( ($('#commitment-confirm-tpl').html() || '') ),
        events: {
            'submit #form-program-commitment': 'onStore',
            'click .closed-commitment': 'onConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // Initialize attributes
         	this.$formCommitment = this.$('#form-program-commitment');

        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$formCommitment );
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if( typeof window.initComponent.select2Trigger == 'function' && _.has($.fn, 'select2') )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();

            if( typeof(window.initComponent.icheckTrigger) == 'function')
                window.initComponent.icheckTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$formCommitment,
                'direct': true
            });

            this.$formCommitment.find(':submit').removeClass('disabled');
        },

        /**
        * Store
        */
        onStore: function (e) {
            e.preventDefault();
            this.$formCommitment.find(':submit').addClass('disabled');
            var data = window.Misc.formToJson( e.target )
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            this.model.save( data, {patch: true, wait: true,
                success: function (model, resp) {

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        txt = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        txt = listError;
                    }
                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            new PNotify({
                                title: 'Estado...',
                                text:  txt,
                                type: 'success',
                                addclass: "stack-custom2"

                            });
                        }else{
                           new PNotify({
                                title: 'Error!',
                                text: txt
                            });
                        }
                    }
                }
            });
        },

        /**
        * Notification Close Confirm
        */
        onConfirm: function (e) {
			e.preventDefault();

            var  data = window.Misc.formToJson(this.$formCommitment);
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            data.action = 'close';

            _this = this

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm(this.model.toJSON()) ,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.model.save( data, {patch: true, wait:true,
                            success: function (model, resp) {

                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    txt = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    txt = listError;
                                }
                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        new PNotify({
                                            title: 'Estado...',
                                            text:  txt,
                                            type: 'success',
                                            addclass: "stack-custom2"

                                        });
                                    }else{
                                       new PNotify({
                                            title: 'Error!',
                                            text: txt
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
   });

})(jQuery, this, this.document);

/**
* Class ProgramCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramCreateEditView = Backbone.View.extend({
        el: '#programs-content',
        templateSurvey: _.template( ($('#survey-program-tpl').html() || '') ),
        templateUrlExternal: _.template( ($('#url-external-program-tpl').html() || '') ),
        events: {
            'submit #form-program': 'addProgram',
            'change #tipo_convocatoria': 'onFields'
        },
        parameters: {
            'codigo_convocatoria': null
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            if(this.model.id){
                this.fieldsShow(this.$el.find('#tipo_convocatoria').val());
            }

            // Events Listener
            this.listenTo( this.model, 'change:codigo_convocatoria', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // references
            this.$wrapperProgramPhases = this.$('#wrapper-render-phases');

            // Initialize attributes
            this.$wrapperImgToCrop = this.$('#wrap-program-uploader-tocrop');
            this.$formCreate = this.$('#form-program');

            this.ready();
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            this.programPhasesListView = new app.ProgramPhasesListView({
                el: this.$wrapperProgramPhases,
                model: this.model,
                collection: this.collection
            });

            this.programPhasesListView.render();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * Add new program
        */
        addProgram: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        // Event change field
        onFields: function (e) {
            e.preventDefault();
            this.fieldsShow($(e.target).val());
        },

        // Render section url external and survey
        fieldsShow: function (param) {
            var urlExternalProgram = this.$el.find('#url-external-program');
            var surveyProgram = this.$el.find('#survey-program');

            if( param == window._tp.typeProgram['external'] ){
                urlExternalProgram.html( this.templateUrlExternal );
                $('#survey-section').remove();
            }

            if( param == window._tp.typeProgram['internal'] ){
                surveyProgram.html( this.templateSurvey );
                $('#url-external-section').remove();
            }
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    window.Misc.redirect( app.AppRouter.navigate( Route.route('convocatoria.edit',{convocatoria: this.model.get('codigo_convocatoria')}) ) );
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-program'),
				imgCrop: this.$('#img-program-tocrop'),
				previewImg: this.$('#program-preview-tocrop'),
				uploaderImg: this.$('#uploader-program-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
                    maxWidthImg : 590 * 4,
					maxHeightImg : 354 * 4,
					minWidthImg : 590,
					minHeightImg : 354
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-program')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {

                            if( resp.success ){
                                _this.$('[name="imagen_convocatoria"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
    });
})(jQuery, this, this.document);

/**
* Class ProgramDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramDetailView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-detail-tpl').html() || '') ),
        templateAldea: _.template( ($('#program-participants-tpl').html() || '') ),
        templateProgramUser: _.template( ($('#program-user-tpl').html() || '') ),
        templateProgramEntity: _.template( ($('#program-entity-tpl').html() || '') ),
        templateConfirm: _.template( ($('#turn-confirm-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport',
            'click .confirm-turn': 'onConfirm'
        },
        parameters: {
            dataFilter: {},
            tab: 'inscritos'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters))
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // overwrite model id attribute
            if( this.model.changed.codigo_convocatoria !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_convocatoria';
                this.model.set( {'codigo_convocatoria': this.model.get('codigo_convocatoria')}, {'silent':true} );
            }

            if (this.model.get('codigo_orientacion_convocatoria') == window._tp.orientationProgram['user']) {
                switch(this.model.get('codigo_convocatoria')) {
                    default:
                        this.$('#grid-container').html( this.templateProgramUser( this.model.toJSON()) );
                        this.$searchordenEmail = this.$('#email');
                        this.$searchordenPhase = this.$('#phase');
                        this.$searchordenNumber = this.$('#number_register');
                        this.$searchordenCity = this.$('#city');
                        this.renderProgramUser();
                    break;
                }
            }else {
                switch(this.model.get('codigo_convocatoria')) {
                    case window._tp.getProgram['invitation_entrepreneurs']:

                        this.$('#grid-container').html( this.templateAldea( this.model.toJSON()) );
                        this.$searchordenEmail = this.$('#email');
                        this.$searchordenPhase = this.$('#phase');
                        this.$searchordenNumber = this.$('#number_register');
                        this.$searchordenEntrepreneurship = this.$('#emprendimiento');
                        this.$searchordenNotified = this.$('#visualizacion');
                        this.$searchordenSortby = this.$('#sortby');
                        this.$searchordenScoring = this.$('#scoring');
                        this.$searchordenSortby_2 = this.$('#sortby_2');
                        this.$searchordenScoring_2 = this.$('#scoring_2');
                        this.renderAldea();
                    break;

                    default:
                        this.$('#grid-container').html( this.templateProgramEntity( this.model.toJSON()) );
                        this.$searchordenNumber = this.$('#number_register');
                        this.$searchordenEmail = this.$('#email');
                        this.$searchordenEntrepreneurship = this.$('#emprendimiento');
                        this.$searchordenCity = this.$('#city');
                        this.renderProgramEntity();
                    break;
                }
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        renderAldea: function () {
            var _this = this;

            this.$gridSearchTable = this.$('#participants-search-table');
            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = _this.model.get('codigo_convocatoria');
                        data.emprendimiento = _this.$searchordenEntrepreneurship.val();
                        data.email = _this.$searchordenEmail.val();
                        data.phase = _this.$searchordenPhase.val();
                        data.visualizacion = _this.$searchordenNotified.val();
                        data.sortby = _this.$searchordenSortby.val();
                        data.scoring = _this.$searchordenScoring.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.sortby_2 = _this.$searchordenSortby_2.val();
                        data.scoring_2 = _this.$searchordenScoring_2.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
                    { data: 'nombre_fase', name: 'nombre_fase' },
                    { data: 'nombre_estado', name: 'nombre_estado' },
                    { data: 'total_evaluation', name: 'total_evaluation' },
                    { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario' },
                    { data: 'codigo_usuario', name: 'codigo_usuario' },
                    { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario' },
                    { data: 'registro_fase_documentador', name: 'registro_fase_documentador'},
                    { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario'}
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.correo_electronico;
                        }
                    },
                    {
                        targets: 7,
                        orderable: false,
                        render: function ( data, type, full, row ) {

                            if( full.visualizacion_usuario ) {
                                return '<a href="#" title="Desactivar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="false" data-register="'+full.codigo_registro_fase_usuario+'" data-scoring="'+full.total_evaluation+'" > <i class="fa fa-toggle-on"></i></a>';
                            }else {
                                return '<a href="#" title="Activar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="true" data-register="'+full.codigo_registro_fase_usuario+'" data-scoring="'+full.total_evaluation+'"> <i class="fa fa-toggle-off"></i></a>';
                            }
                        }
                    },
                    {
                        targets: 8,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlPlatform('encuesta/revision/'+full.url_encuesta+'/'+full.codigo_usuario_encuesta) + '" title="Ver aplicación" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-file-text"></i></a>';
                        }
                    },
                    {
                        targets: 9,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlPlatform('proyecto/'+full.nickname_usuario+'/convocatorias') + '" title="Ver resultado" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-tachometer"></i></a>';
                        }
                    },
                    {
                        targets: 10,
                        orderable: false,
                        render: function ( data, type, full, row ) {

                            if(full.codigo_fase == window._tp.getPhases['two_challenge'] || full.codigo_fase == window._tp.getPhases['three_challenge'] ) {
                                return '<a href="' + window.Misc.urlFull(Route.route('convocatoria.fase.documentador.show', {'documentador': full.registro_fase_documentador})) + '" title="Documentador" class="btn btn-default btn-xs"><i class="fa fa-pencil-square-o"></i></a>';
                            }else{
                                return '';
                            }
                        }
                    },
                    {
                        targets: 11,
                        orderable: false,
                        render: function ( data, type, full, row ) {

                            if(full.codigo_fase == window._tp.getPhases['three_challenge']) {
                                return '<a href="' + window.Misc.urlFull(Route.route('convocatoria.fase.compromiso.show', {'compromiso': full.codigo_registro_fase_usuario})) + '" title="Carta Compromiso" class="btn btn-default btn-xs"><i class="fa fa-envelope"></i></a>';
                            }else{
                                return '';
                            }
                        }
                    }
                ]
            });
        },

        /**
        * render program user
        */
        renderProgramUser: function (data) {
            var _this = this;

            this.$gridSearchTable = this.$('#program-user-search-table');
            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = _this.model.get('codigo_convocatoria');
                        data.email = _this.$searchordenEmail.val();
                        data.phase = _this.$searchordenPhase.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.city = _this.$searchordenCity.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'nombre_ciudad', name: 'nombre_ciudad' },
                    { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
                    { data: 'nombre_fase', name: 'nombre_fase' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    }
                ]
            });
        },

        /**
        * render program entity
        */
        renderProgramEntity: function (data) {
            var _this = this;

            this.$gridSearchTable = this.$('#participants-search-table');
            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = _this.model.get('codigo_convocatoria');
                        data.number_register = _this.$searchordenNumber.val();
                        data.email = _this.$searchordenEmail.val();
                        data.emprendimiento = _this.$searchordenEntrepreneurship.val();
                        data.city = _this.$searchordenCity.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'nombre_ciudad', name: 'nombre_ciudad' },
                    { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
                    { data: 'nickname_usuario', name: 'nickname_usuario'}
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.correo_electronico;
                        }
                    },
                    {
                        targets: 5,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlPlatform('proyecto/' + data) + '" title="Ver emprendimiento" class="btn btn-default btn-xs" ><i class="fa fa-file-text"></i></a>';
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$gridSearchTable,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.gridSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenEmail.val('');
            this.$searchordenNumber.val('');


            if (this.model.get('codigo_orientacion_convocatoria') == window._tp.orientationProgram['user']) {
                switch(this.model.get('codigo_convocatoria')) {
                    default:
                        this.$searchordenPhase.val('1');
                        this.$searchordenCity.val('');
                    break;
                }
            }else {
                switch(this.model.get('codigo_convocatoria')) {
                    case window._tp.getProgram['invitation_entrepreneurs']:
                        this.$searchordenEntrepreneurship.val('');
                        this.$searchordenPhase.val('1');
                        this.$searchordenNotified.val('');
                        this.$searchordenSortby.val('');
                        this.$searchordenScoring.val('');
                        this.$searchordenSortby_2.val('');
                        this.$searchordenScoring_2.val('');
                    break;

                    default:
                        this.$searchordenEntrepreneurship.val('');
                        this.$searchordenCity.val('');
                    break;
                }
            }

            this.gridSearchTable.ajax.reload();
        },

        /**
        * confirm turn
        */
        onConfirm: function (e) {
            e.preventDefault();

            this.participantProgramModel = new app.ParticipantProgramModel();
            this.listenToOnce( this.participantProgramModel, 'request', this.loadSpinner );

            var data = {
                turn: $(e.currentTarget).data('turn'),
                codigo_registro_fase_usuario: $(e.currentTarget).data('register')
            },
            _this = this

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm(this.model.toJSON()) ,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.participantProgramModel.save( data, {patch: true, wait:true,
                            success: function (model, resp) {

                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    txt = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    txt = listError;
                                }
                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        new PNotify({
                                            title: 'Estado...',
                                            text:  txt,
                                            type: 'success',
                                            addclass: "stack-custom2"

                                        });
                                        _this.gridSearchTable.ajax.reload( null, false );
                                    }else{
                                       new PNotify({
                                            title: 'Error!',
                                            text: txt
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /**
        * Filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$('#form-filter-program'));
            data.program = this.model.get('codigo_convocatoria');
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporte.index', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class ProgramDocumenterView extends of Backbone View
* @author TuProyecto || Desarrolladores : @xindykatalina | @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramDocumenterView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-documenter-tpl').html() || '') ),
        events: {
            'submit #form-documenter': 'onStore'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender', 'onReadyFile', 'onCompleteLoadFile');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.categoryProductsList = new app.CategoryProductsList();
            this.resultEvaluationList = new app.ResultEvaluationList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change:codigo_registro_fase_usuario', this.render );
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$wrapperCategory = this.$('#categories-list-product');
            this.$wrapperResult = this.$('#result-list-evaluation');
            this.$uploaderFile = this.$('#attach-file-program-documenter');

            // overwrite model id attribute
            if( this.model.changed.codigo_registro_fase_usuario !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_registro_fase_usuario';
                this.model.set({'codigo_registro_fase_usuario': this.model.get('codigo_registro_fase_usuario')}, {'silent':true});
            }

            // Initialize attributes
         	this.$formDocumenter = this.$('#form-documenter');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
            this.renderUploaderFile();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            // instance of Category product view
            this.categoryProductListView = new app.CategoryProductListView({
                el: this.$wrapperCategory,
                collection: this.categoryProductsList,
                parameters: {
                    //
                }
            });

            this.categoryProductListView.render();
            this.categoryProductsList.fetch({ data:{'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });

            // instance of participant program view
            this.resultEvaluationListView = new app.ResultEvaluationListView({
                el: this.$wrapperResult,
                collection: this.resultEvaluationList,
                parameters: {
                    //
                }
            });

            this.resultEvaluationListView.render();
            this.resultEvaluationList.fetch({ data:{'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$formDocumenter );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$formDocumenter,
                'direct': true
            });

            this.$formDocumenter.find(':submit').removeClass('disabled');
        },

        /**
        * Store
        */
        onStore: function (e) {
            e.preventDefault();
            this.$formDocumenter.find(':submit').addClass('disabled');
            var data = window.Misc.formToJson( e.target )
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            this.model.save( data, {patch: true, wait: true,
                success: function (model, resp) {

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        txt = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        txt = listError;
                    }
                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            new PNotify({
                                title: 'Estado...',
                                text:  txt,
                                type: 'success',
                                addclass: "stack-custom2"

                            });
                        }else{
                           new PNotify({
                                title: 'Error!',
                                text: txt
                            });
                        }
                    }
                }
            });
        },

        // ==============================================
		//           start attachment uploader
		// ==============================================
		/**
		* render files uploader
		*/
		renderUploaderFile: function () {
			var _this = this;

			this.$uploaderFile.fineUploader({
				debug: false,
				template: 'qq-attachments-template',
				request: {
					inputName: 'file',
					endpoint: window.Misc.urlFull(Route.route('adjunto.documentador.index')),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content'),
                        'codigo_registro_fase_usuario': this.model.get('codigo_registro_fase_usuario')
					}
				},
				thumbnails: {
					placeholders: {
						waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
						notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
					}
				},
				autoUpload: true,
				multiple: false,
				validation: {
					allowedExtensions: ['pdf'],
					itemLimit: 0,
					stopOnFirstInvalidFile: false,
					sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
				},
				// Events handlers
				callbacks: {
					onSubmitted: _this.onReadyFile,
					onComplete: _this.onCompleteLoadFile,
                    onStatusChange: function (id, oldStatus, newStatus) {

                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {

                            // $element.find('.qq-attachment-required').val(dataDeliverable.direccion_adjunto);
                            window.setTimeout(function () {
                                var $itemFile = _this.$uploaderFile.fineUploader('getItemByFileId', id);
                                _this.itemWasLoaded( $itemFile, {'direccion_adjunto': _this.model.get('adjunto_carta_notificacion').direccion_adjunto} );
                            }, 500);
                        }
                    }
				},
				dragAndDrop: {
					extraDropzones: []
				},
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...'
                },
				showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});

            // add initial file
			if( !_.isEmpty(this.model.get('adjunto_carta_notificacion')) ) {
				this.$uploaderFile.fineUploader('addInitialFiles', [this.model.get('adjunto_carta_notificacion')]);
			}
		},

        /**
        * when the file is put over loader
        * @param Number id
        * @param String name
        */
        onReadyFile: function (id, name) {
        	this.ready();
        },

        /**
		* complete upload of file
		* @param Number id
		* @param Strinf name
		* @param Object resp
		*/
		onCompleteLoadFile: function (id, name, resp) {

			var $itemFile = this.$uploaderFile.fineUploader('getItemByFileId', id);
			this.$uploaderFile.fineUploader('setUuid', id, resp.uuid);
			this.itemWasLoaded($itemFile, resp);
		},

        /**
		* when item was loaded
        * @param $itemFile Element
        * @param fileObj Object
		*/
		itemWasLoaded: function ($itemFile, fileObj) {

			$itemFile.find('.preview-link').attr('href', fileObj.direccion_adjunto);
		}
   });

})(jQuery, this, this.document);

/**
* Class ProgramItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#program-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-program-tpl').html() || '') ),
        events: {
            'click .danger': 'onModalConfirm',
            'click .success': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ProgramListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramListView = Backbone.View.extend({

        el: '#programs-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // initialize reference to elements
            this.$formFilter = this.$('#form-program-filter');
            this.$postsWrap = this.$('#list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-program-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': '#form-filters-marketplace',
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listener custome
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getFirstData);
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        render: function () {
            var _this = this;
            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {

                            // navigate to route
                            app.AppRouter.navigate( Route.route('convocatoria.index', newDataFilter), {trigger: false, replace: true} );
                            _this.getFirstData(newDataFilter, true)
                        },
                        'dataFilter': _.extend({}, _this.parameters.dataFilter)
                    }
                });
            });
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getFirstData: function  (dataFilter, replace) {

            dataFilter || (dataFilter = {});
            replace || (replace = false);

            if(replace) {
                this.parameters.dataFilter = dataFilter;
            }else{
                _.extend( this.parameters.dataFilter, dataFilter );
            }

            this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
            this.pageOld = this.collection.state.currentPage;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object programModel Model instance
		*/
		addOne: function (programModel) {

		   var view = new app.ProgramItemView({
				model: programModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(programModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$postsWrap );
        },

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$postsWrap,
				'direct': false
			});

			window.Misc.removeSpinner({'wrap': this.$postsWrap})

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

			var fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1,
				toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
   });

})(jQuery, this, this.document);

/**
* Class ProgramPhasesItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'dd-item dd3-item',
        templatePhases: _.template( ($('#item-phases-tpl').html() || '') ),
        templateConfirm: _.template( ($('#phase-active-tpl').html() || '') ),
        events: {
            'click .edit-phase': 'onEdit',
            'click .active-phase': 'onModalConfirm',
            'click .inactive-phase': 'onModalConfirm',
        },
		parameters: {
		   template: 'templatePhases'
		},
        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$el.data('codigo_fase', this.model.get('codigo_fase'));
            this.$el.data('orden_fase', this.model.get('orden_fase'));

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            return this;
        },

        /*
        * Modal edit content
        */
        onEdit: function (e) {
            e.preventDefault();

            this.programPhasesWindow = new app.ProgramPhasesWindow({
                model: this.model,
                parameters: {
                    data:{
                        codigo_fase: this.model.get('codigo_fase'),
                    }
                }
            });
            this.programPhasesWindow.render();
        },

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },
    });

})(jQuery, this, this.document);

/**
* Class ProgramPhasesListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesListView = Backbone.View.extend({
        template: _.template( ($('#item-phases-tpl').html() || '') ),
        events: {
            'change .dd': 'onGetNestable',
            'click #add-program-phase' : 'onModalProgramPhases',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);


            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Collection phases
            // this.collection.comparator = 'orden_fase';

            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addPhase );
			this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$wrapperPhases = this.$('#nestable');

            // reference to views
            this.referenceViews();
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configNestable == 'function' ){
                window.initComponent.configNestable();
            }

            if( typeof window.initComponent.validateForm == 'function' ){
                window.initComponent.validateForm();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
		* Render view comment by model
		* @param Object phase Model instance
		*/
		addPhase: function (phase) {

            var view = new app.ProgramPhasesItemView({
				model: phase,
				parameters: _.extend(this.parameters, {
					template: 'templatePhases'
				})
			});

			this.$wrapperPhases.find('ol').append( view.render().el );

		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperPhases.html('');
			this.collection.forEach( this.addPhase, this );
		},

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperPhases );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Change position
        */
        onGetNestable: function (e) {
            var _this = this;
            var sortedItems = $(e.target).nestable('serialize');

            _.each(sortedItems, function (sortItem, indx) {
                sortItem.orden_fase = indx + 1;
            });

            $.post( window.Misc.urlFull( Route.route('convocatoria.fase.orden') ), {
                '_token': $('meta[name=csrf-token]').attr('content'),
                data: sortedItems
            }).success( function (resp){

                window.Misc.removeSpinner({
                    wrap: _this.$el,
                    direct: false
                });

                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox({
                            text: resp.message,
                            type: 'success',
                            closeTime: 5000
                        });

                        // Sort new collection
                        _this.collection.set(sortedItems, {merge:true, add:false, remove:false});
                    }else {
                        window.Misc.showAlertBox({
                            text: resp.errors,
                            type: 'alert',
                            closeTime: 5000
                        });

                        // Sort initial collection
                        _this.addAll();
                    }
                }
            });
        },

        /**
        * Modal program phases
        */
        onModalProgramPhases: function (e) {
            e.preventDefault();

            //  Program phase model
            this.phaseModel = new app.PhaseModel();

            this.listenToOnce( this.phaseModel, 'change:codigo_convocatoria', function (model) {
                this.collection.add(model);
            });

            this.programPhasesWindow = new app.ProgramPhasesWindow({
                model: this.phaseModel,
                parameters: {
                    data:{
                        codigo_convocatoria: this.model.get('codigo_convocatoria')
                    }
                }
            });
            this.programPhasesWindow.render();
        }
   });

})(jQuery, this, this.document);

/**
* Class ResultEvaluationItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ResultEvaluationItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#result-evaluation-item-tpl').html() || '') ),
        events: {
            // 
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */ 
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) )

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {
            
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        }

    });

})(jQuery, this, this.document);


/**
* Class ResultEvaluationListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ResultEvaluationListView = Backbone.View.extend({

        tagName: 'ul',
        events: {
            //
        },
        parameters: {
            //dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            // Events Listener

            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render ); 

        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
            _this = this;

            // initialize reference
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Render view comment by model
        * @param Object ResultEvaluationModel Model instance
        */
        addOne: function (ResultEvaluationModel) {

            var view = new app.ResultEvaluationItemView({
                model: ResultEvaluationModel,
                parameters: {
                    dataFilter: this.parameters.dataFilter
                }
            });

            this.$el.find('tbody').append( view.render().el );
        },

        /**
        * Render all view participant of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            window.Misc.removeSpinner({
                'wrap': this.$('table'),
                'direct': false
            });
        }
   });

})(jQuery, this, this.document);






/**
* Class RoleCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.RoleCreateEditView = Backbone.View.extend({
        el: '#programs-content',
        templateMultiSelect: _.template( ($('#multiselect-tpl').html() || '') ),
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            'submit #form-role': 'addRole'
        },
        parameters: {
            'codigo_convocatoria': null
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change:id', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // references
            // this.$wrapperProgramPhases = this.$('#wrapper-render-phases');

            // Initialize attributes
            // this.$formCreate = this.$('#form-program');

            this.$('#multiple-select').html( this.templateMultiSelect(  ) );

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
        * fires libraries js
        */
        ready: function () {
            //
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            // this.programPhasesListView = new app.ProgramPhasesListView({
            //     el: this.$wrapperProgramPhases,
            //     model: this.model,
            //     collection: this.collection
            // });
            //
            // this.programPhasesListView.render();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * Add new role
        */
        addRole: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    app.AppRouter.navigate( Route.route('rol.edit',{rol: this.model.get('id')}) );
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

			var fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1,
				toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });
})(jQuery, this, this.document);

/**
* Class RoleListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.RoleListView = Backbone.View.extend({

        el: '#role-content',
        template: _.template( ($('#role-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-role-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$roleListSearchTable   = this.$('#role-list-search-table');
            this.$searchNombre          = this.$('#title');
            this.$searchState           = this.$('#codigo_estado');
            this.$formFilters           = this.$('#form-role-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.roleListSearchTable = this.$roleListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('rol.index') ),
                    data: function( data ) {
                        data.title   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'title',        name: 'title'       },
                    { data: 'description',  name: 'description' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 2,
                        width: '5%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull(Route.route('rol.edit', {rol: full.id}) ) +'" title="Editar rol" class="btn btn-default btn-xs primary"><i class="glyphicon glyphicon-pencil blue"></i></a>'+
                                '<a title="Inactivar rol" data-id="'+ full.id +'" class="btn btn-default btn-xs success"><i class="glyphicon glyphicon-ok green"></i></a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['inactive'] ) {
                        $(row).find('.green').attr( "class", "glyphicon glyphicon-remove red" );
                        $(row).find('.success').attr( "title", "Activar rol" );
                    }if(data.codigo_estado == window._tp.getState['active']){
                        $(row).find('.red').attr( "class", "glyphicon glyphicon-ok green" );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.roleListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            // this.$searchState.val('');

            this.roleListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.roleModel = new app.RoleModel();
            this.listenToOnce( this.roleModel, 'request', this.loadSpinner );

            var _this = this,
                data = {
                    'id': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.roleModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.roleListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class SurveyView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.SurveyView = Backbone.View.extend({

        el: '#surveys-content',
        template: _.template( ($('#survey-detail-tpl').html() || '') ),
        events: {
            // 
        },
        parameters: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            // Events Listener
            this.listenTo( this.model, 'change:codigo_encuesta', this.render);
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class UserDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserDetailView = Backbone.View.extend({

        el: '#user-content',
        templateMultiSelect: _.template( ($('#multiselect-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            userCode: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if( _.isObject(opts) && opts.parameters ) {
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            var _this = this;

            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = {};
            attributes.codigo_usuario = this.parameters['userCode'];
            attributes.roles = this.collection.toJSON();

            this.$('#multiple-select').html( this.templateMultiSelect( attributes ) );

            // overwrite model id attribute
            this.referenceViews();
            this.ready();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var _this = this;

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        }
   });

})(jQuery, this, this.document);

/**
 * Created by root on 14/03/17.
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserListView = Backbone.View.extend({

        el: '#user-content',
        template: _.template( ($('#user-list-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport',
            'click .active-product': 'onConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$userListSearchTable   = this.$('#user-list-search-table');
            this.$searchNombre          = this.$('#nombre_usuario');
            this.$searchNickname        = this.$('#nickname_usuario');
            this.$searchEmail           = this.$('#correo_electronico');
            this.$searchCity            = this.$('#codigo_ciudad');
            this.$formFilters           = this.$('#form-user-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.userListSearchTable = this.$userListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.index') ),
                    data: function( data ) {
                        data.nombre_usuario   = _this.$searchNombre.val();
                        data.nickname_usuario   = _this.$searchNickname.val();
                        data.correo_electronico = _this.$searchEmail.val();
                        data.nombre_ciudad = _this.$searchCity.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario',           name: 'nombre_usuario'           },
                    { data: 'nickname_usuario',         name: 'nickname_usuario'         },
                    { data: 'correo_electronico',       name: 'correo_electronico'       },
                    { data: 'fecha_nacimiento_usuario', name: 'fecha_nacimiento_usuario' },
                    { data: 'ciudad',                   name: 'ciudad'                   },
                    { data: 'fecha_aceptacion_terminos',name: 'fecha_aceptacion_terminos'},
                ],
                order: [
                    [ 1, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('usuario.show', {usuario: full.codigo_usuario})) + '" title="Ver usuario" style="color:#3FC1A5">'+full.nombre_usuario+'</a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        search: function(e) {
            e.preventDefault();
            this.userListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchEmail.val('');
            this.$searchNickname.val('');
            this.$searchCity.val('');

            this.userListSearchTable.ajax.reload();
        },

        /**
         * on filter export
         */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'usuario.exportar.excel', data) ) );
        }

    });

})(jQuery, this, this.document);

/**
* Class EditSaleAgreementView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.EditSaleAgreementView = Backbone.View.extend({

		el: '#wrapper-render-agreement',
		template: _.template( ($('#marketplace-agreement-edit-tpl').html() || '') ),
		templateActionsBtn: _.template( ($('#btn-actions-agreement-purchase-tpl').html() || '') ),
		events: {
			'click #add-agreement-activity'         : 'onAddActivity',
            'click #add-agreement-deliverable'      : 'onAddDeliverable',
			'click #add-agreement-adviser'          : 'onAddAdviser',
			'click #add-agreement-businessman'      : 'onAddMember',
			'click #enviar-revision'                : 'onSendReviewAgreement',
			'click #confirmar'                      : 'onConfirmAgreement',
			'click #confirm-sale-agreement'         : 'onConfirm',
            'change #descripcionagreement'          : 'onChangeField',
            'change #resultadosagreement'           : 'onChangeField',
        },
        parameters: {
           sale: null,
           tab: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
        	_.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes
            this.activitiesList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.actividad.index')),
            	model: Backbone.Model.extend({ idAttribute: 'codigo_actividad_acuerdo', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.actividad.index')) })
            }) );

            this.deliverablesList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.entregable.index')),
            	model: Backbone.Model.extend({ idAttribute: 'codigo_entregable_acuerdo', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.entregable.index'))})
            }) );

            this.advisorsList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.usuario.index')),
                model: Backbone.Model.extend({ idAttribute: 'codigo_usuario_acuerdo', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.usuario.index'))})
            }) );

            this.businessmansList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.businessman.index')),
                model: Backbone.Model.extend({ idAttribute: 'codigo_usuario_empresario', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.empresario.index'))})
            }) );

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            //Init Attribute
            this.discussionList = new app.DiscussionSaleAgreementList();

            var _this = this;
			this.render = _.wrap(this.render, function(render) {

				_this.trigger('beforeRender');

				render();

				_this.trigger('afterRender');

				return _this;
			});

            // Events Listener
            this.listenTo( this.model, 'change:codigo_acuerdo_compra', this.render );
            this.listenTo( this.model, 'change:codigo_estado', this.changedState );
            this.listenTo( this.model, 'change:codigo_compra', this.getSale );
            this.listenTo( this.model, 'change:actividad_acuerdo', this.renderActionsBtn );
            this.listenTo( this.model, 'change:asesor_acuerdo', this.renderActionsBtn );
            this.listenTo( this.model, 'change:entregable_acuerdo', this.renderActionsBtn );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.activitiesList, 'add', this.addOneActivity );
            this.listenTo( this.deliverablesList, 'add', this.addOneDeliverable );
            this.listenTo( this.advisorsList, 'add', this.addOneAdviser );
            this.listenTo( this.businessmansList, 'add', this.addOneMember );
            this.listenTo( this.activitiesList, 'change:codigo_estado_compra', this.changeStateCars );
            this.listenTo( this.deliverablesList, 'change:codigo_estado_compra', this.changeStateCars );
            this.listenTo( this.advisorsList, 'change:codigo_estado_compra', this.changeStateCars );
            this.listenTo( this.businessmansList, 'change:codigo_estado_compra', this.changeStateCars );

            // Events customize
            this.on( 'beforeRender', this.beforeRender );
			this.on( 'afterRender', this.afterRender );
        },

        /**
		* view render
        */
        render: function () {
            // render
        	var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

        	// Reference to elements
        	this.$formCreate           = this.$('#form-edit-sale-agreement');
        	this.$wrapperActivities    = this.$('#sale-agreement-activities');
        	this.$wrapperDeliverables  = this.$('#sale-agreement-deliverables');
            this.$wrapperAdvisors      = this.$('#sale-agreement-advisors');
            this.$wrapperBusinessman   = this.$('#sale-agreement-businessman');
            this.$actionsBtnWrap       = this.$('#btn-actions-agreement-purchase');

            // render actions buttons
            this.renderActionsBtn();

        	// fill carts of sale agreement
        	if( this.model.hasChanged('actividad_acuerdo') || this.model.hasChanged('asesor_acuerdo') || this.model.hasChanged('entregable_acuerdo') || this.model.hasChanged('empresario_acuerdo') )
        		this.fillCarts();

        	return this;
        },

        /**
        * render actions buttons
        */
        renderActionsBtn: function() {
            var attributes = this.model.toJSON();
        	attributes['tab'] = this.parameters.tab;

            this.$actionsBtnWrap.html( this.templateActionsBtn(attributes) );
        },

        /**
		* fill sale agreement carts
        */
        fillCarts: function () {
        	this.activitiesList.reset({silent:true});
        	this.deliverablesList.reset({silent:true});
            this.advisorsList.reset({silent:true});
            this.businessmansList.reset({silent:true});

        	this.activitiesList.set( this.model.get('actividad_acuerdo') );
        	this.deliverablesList.set( this.model.get('entregable_acuerdo') );
            this.advisorsList.set( this.model.get('asesor_acuerdo') );
            this.businessmansList.set( this.model.get('empresario_acuerdo') );
        },

        /**
		* Fires before of run render function
		*/
		beforeRender: function() {
			//
		},

		/**
		* Fires after of run render function
		*/
		afterRender: function() {
			this.ready();
		},

		/**
		* fires libraries js
		*/
		ready: function () {

			var _this = this;

			// reload plugins
			if( typeof window.initComponent.datepickerTrigger == 'function' && _.has($.fn, 'daterangepicker') )
				window.initComponent.datepickerTrigger();

            this.$(':input[data-inputmask]').inputmask();
		},

		/**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$formCreate );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp ) {
            // response success or error

            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
							(resp.message !== undefined ? resp.message : '')
							: resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false,
                'callback': (function (conf, re, _this) {
                    return function () {

                    	if(re.success !== undefined) {
	                        if( re.success ){
	                        	if(re.message) {
	                        		window.Misc.showAlertBox( conf );
	                        	}

	                        	if( _this.model.isNew() || _this.model._changing ) {
	                        		window.app.AppRouter.navigate( Route.route('marketplace.ventas.index'), { trigger: true } );
	                        	}
	                            return;
	                        }
	                        window.Misc.showAlertBox( conf );
                    	}
                    }
                })(this.configAlert, resp, this)
            });
        },

		/**
		* add one activity
		* @param Object activity model
		*/
		addOneActivity: function (activity) {

			var view = new app.SaleAgreementCarView({
				model: activity,
				parameters: _.extend({
					template: 'templateActivity'
				}, this.parameters)
			});

			this.$wrapperActivities.append( view.render().el );
		},

		/**
		* add new development activity
		*/
		onAddActivity: function (e) {
			e.preventDefault();

			var data = window.Misc.formToJson(this.$formCreate),
				newData = _.pick(data, 'desc_actividad_acuerdo', 'sesiones_presencial', 'sesiones_virtual', 'resp_actividad_acuerdo', 'fecha_inicial_actividad_acuerdo', 'fecha_final_actividad_acuerdo');

			// add responsible
			newData[data['resp_actividad_acuerdo']] = true;
			newData['codigo_acuerdo_compra'] = this.model.get('codigo_acuerdo_compra');

			// validate fieldset inputs
			if( this.validateFields($('#fields_agreement_activities').data('parsley-group')) ) {

                this.activitiesList.create(newData, {success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';

                        // reset fieldset inputs
                        this.resetFields( this.$formCreate.find('[name="fields_agreement_activities"]') );
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

                    window.Misc.showAlertBox({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        closeTime: 5000
                    });
                }.bind(this)});
            }
		},

		/**
		* add one deliverable
		* @param Object deliverable model
		*/
		addOneDeliverable: function (deliverable) {
			var view = new app.SaleAgreementCarView({
				model: deliverable,
				parameters: _.extend({
					template: 'templateDeliverable'
				}, this.parameters)
			});

			this.$wrapperDeliverables.append( view.render().el );
		},

		/**
		* add new development deliverable
		*/
		onAddDeliverable: function (e) {
			e.preventDefault();

			var data = window.Misc.formToJson(this.$formCreate),
				newData = _.pick(data, 'descripcion_entregable');

            newData['codigo_acuerdo_compra'] = this.model.get('codigo_acuerdo_compra');

			// validate fieldset inputs
			if( this.validateFields($('#fields_agreement_deliverables').data('parsley-group')) ) {
                this.deliverablesList.create(newData, {success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';

                        // reset fieldset inputs
                        this.resetFields( this.$formCreate.find('[name="fields_agreement_deliverables"]') );
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

                    window.Misc.showAlertBox({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        closeTime: 5000
                    });
                }.bind(this)});
            }
		},

        /**
        * add one adviser
        * @param Object advider model
        */
        addOneAdviser: function (adviser) {

            var view = new app.SaleAgreementCarView({
                model: adviser,
                parameters: _.extend({
                    template: 'templateAdviser'
                }, this.parameters)
            });

            this.$wrapperAdvisors.append( view.render().el );
        },

        /**
        * add new development adviser
        */
        onAddAdviser: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson(this.$formCreate),
            newData = _.pick(data, 'nombre_usuario_acuerdo', 'cargo_usuario_acuerdo', 'correo_usuario_acuerdo');
            newData['codigo_acuerdo_compra'] = this.model.get('codigo_acuerdo_compra');

            // validate fieldset inputs
            if( this.validateFields($('#fields_agreement_advisors').data('parsley-group')) ) {
                this.advisorsList.create(newData, {success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';

                        // reset fieldset inputs
                        this.resetFields( this.$formCreate.find('[name="fields_agreement_advisors"]') );
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

                    window.Misc.showAlertBox({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        closeTime: 5000
                    });
                }.bind(this)});
            }
        },

        /**
        * add one businessman
        * @param Object businessman model
        */
        addOneMember: function (adviser) {

            var view = new app.SaleAgreementCarView({
                model: adviser,
                parameters: _.extend({
                    template: 'templateMember'
                }, this.parameters)
            });

            this.$wrapperBusinessman.append( view.render().el );
        },

        /**
        * add new development businessman
        */
        onAddMember: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson(this.$formCreate),
            newData = _.pick(data, 'nombre_usuario_empresario', 'cargo_usuario_empresario', 'correo_usuario_empresario');
            newData['codigo_acuerdo_compra'] = this.model.get('codigo_acuerdo_compra');

            // validate fieldset inputs
            if( this.validateFields($('#fields_agreement_businessman').data('parsley-group')) ) {
                this.businessmansList.create(newData, {success: function(model, resp, opts){
                    if(resp.success) {
                        message = resp.message;
                        typeMessage = 'success';

                        // reset fieldset inputs
                        this.resetFields( this.$formCreate.find('[name="fields_agreement_businessman"]') );
                    }else {
                        message = resp.errors.desc_actividad_acuerdo;
                        typeMessage = 'error';
                    }

                    window.Misc.showAlertBox({
                        title: 'Información',
                        text: message,
                        type: typeMessage,
                        closeTime: 5000
                    });
                }.bind(this)});
            }
        },

		/**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('').removeAttr();

			this.ready();
		},

		/**
		* @param fieldSet String|Element
		* @param e Event|Object with property type
		*/
		validateFields: function (groupValid) {
            this.$formCreate.parsley().validate({group: groupValid, force: true });
			return this.$formCreate.parsley().isValid({group: groupValid, force: true });
		},

        /**
        * confirm agreement
        */
        onConfirmAgreement: function (e) {
            e.preventDefault();
            var _this = this;

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template($("#confirm-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Confirmar acuerdo de negociación",
                    onConfirm: function () {
                        var data = window.Misc.formToJson(_this.$formCreate);
                        data['codigo_compra'] = _this.model.get('codigo_acuerdo_compra');

                        _this.model.save(data, {patch: true, wait:true});
                    }
                }
            });

            this.acceptConfirm.render();

        },

		/**
		* send review agreement
		*/
		onSendReviewAgreement: function (e) {
			e.preventDefault();
            var _this = this;

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template($("#send-review-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Enviar acuerdo de negociación a revisión",
                    onConfirm: function () {

                        var data = window.Misc.formToJson(_this.$formCreate),
            				storeData = _.pick(data, '_token');

                        storeData['codigo_compra']       = _this.model.get('codigo_acuerdo_compra');
                        storeData['codigo_estado']       = window._tp.getStateAgreement['active'];

                        _this.model.save(storeData, {patch: true, wait:true});
                    }
                }
            });

            this.acceptConfirm.render();
		},

        /**
        * change view
        */
        changedState: function (model, value){
            if( this.model.get('codigo_estado') !== window._tp.getStateAgreement['active'] && this.model.get('codigo_estado') !== window._tp.getStateAgreement['confirmed'] ) return;

            window.Misc.redirect( window.Misc.urlFull(Route.route('marketplace.transacciones.acuerdo.show', {'acuerdo': this.model.get('codigo_acuerdo_compra')})) );
        },

        /**
        * change states cars
        */
        changeStateCars: function(model, statePurchase, opts) {

            if( model.collection === this.activitiesList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'actividad_acuerdo': model.collection.toJSON()
                });
            }
            if( model.collection === this.deliverablesList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'entregable_acuerdo': model.collection.toJSON()
                });
            }
            if( model.collection === this.advisorsList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'asesor_acuerdo': model.collection.toJSON()
                });
            }
            if( model.collection === this.businessmansList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'empresario_acuerdo': model.collection.toJSON()
                });
            }
        },

        /**
        * change text fields
        */
        onChangeField: function(e) {
            e.preventDefault();
            var attributes = this.model.toJSON();
            attributes['tab'] = this.parameters.tab;

            var data = window.Misc.formToJson(this.$formCreate), storeData = _.pick(data, 'alcance_acuerdo_compra', 'resultados_acuerdo_compra', '_token');

            if( $.trim(data['alcance_acuerdo_compra']) === this.model.get('alcance_acuerdo_compra') && $.trim(data['resultados_acuerdo_compra']) === this.model.get('resultados_acuerdo_compra') ) {
                return;
            }

            storeData['codigo_compra'] = this.model.get('codigo_acuerdo_compra');
            storeData['codigo_estado'] = window._tp.getStateAgreement['correction'];

            this.model.save(storeData, {patch: true, wait:true});

            this.$actionsBtnWrap.html( this.templateActionsBtn(attributes) );
        },

        /**
        * submit new discussion
        */
        onSubmitDiscussion: function(e){
            e.preventDefault();

            var data = window.Misc.formToJson(this.$formDiscussion);
        }
	});

})(jQuery, this, this.document)

/**
* Class SaleAgreementCarView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.SaleAgreementCarView = Backbone.View.extend({

		tagName: 'tr',
		templateActivity: _.template( ($('#item-agreement-sale-activity-tpl').html() || '') ),
		templateDeliverable: _.template( ($('#item-agreement-sale-deliverable-tpl').html() || '') ),
        templateAdviser: _.template( ($('#item-agreement-sale-adviser-tpl').html() || '') ),
        templateMember: _.template( ($('#item-agreement-sale-businessman-tpl').html() || '') ),
		events: {
			'click .remove-item-agreement'   : 'onRemove',
			'click #confirm-sale-agreement'  : 'onConfirm'
		},
		parameters: {
		   tab: '',
		   template: 'templateActivity'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			attributes['tab'] = this.parameters.tab;

			this.$el.html( this[this.parameters.template](attributes) );

            // instance editing view
            this.editingView = new app.EditingView({ el: this.el, model: this.model });

			return this;
		},

        /**
        * Remove item Agreement
        */
		onRemove: function (e) {
			e.preventDefault();

            var _this = this;

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    dataFilter: {
                        'codigo_acuerdo_compra': this.model.get('codigo_acuerdo_compra')
                    },
                    template: _.template($("#remove-item-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Eliminar item de acuerdo",
                    callBack: function(stateResp, resp) {

                        // if response is success
                        if(stateResp) {
                            window.Misc.showAlertBox({
                                text: resp.message,
                                type: 'success',
                                closeTime: 5000
                            });

                            this.$el.fadeOut('fast', function() {
                			   this.remove();
                            }.bind(this));
                        }
                    }.bind(this)
                }
            });
            this.acceptConfirm.render();
		}
	});

})(jQuery, this, this.document);

/**
* Class AppRouter of Backbone Router
* @author TuProyecto || @dropecamargo
* @link http://tuproyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AppRouter = new( Backbone.Router.extend({
        routes : {
            'menu(/)': 'getMenuMain',
            'convocatoria(/)': 'getProgramMain',
            'convocatoria/create': 'getProgramCreate',
            'convocatoria/:convocatoria/edit': 'getProgramEdit',
            'convocatoria/:convocatoria(?*queryString)': 'getProgram',
            'convocatoria/fase/documentador/:documentador': 'getDocumenter',
            'convocatoria/fase/compromiso/:compromiso': 'getCommitment',
            'contenido(?*queryString)': 'getArticleMain',
            'contenido/create': 'getArticleCreate',
            'contenido/:article/edit': 'getArticleCreate',
            'curso(?*queryString)': 'getCourseMain',
            'curso/create': 'getCourseCreate',
            'curso/:course/edit': 'getCourseEdit',
            'evaluacion(/)': 'getEvaluationMain',
            'evaluacion/asignacion': 'getAssignmentMain',
            'evaluacion/asignacion/:asignacion': 'getAssignment',
            'evaluacion/:evaluacion(?*queryString)': 'getEvaluation',
            'marketplace(/)': 'getProductMain',
            'marketplace/transacciones(/)': 'getTransactionsMain',
            'marketplace/transacciones/acuerdo/:acuerdo': 'getAgreement',
            'marketplace/transacciones/evaluacion/:compra': 'getMarketplaceEvaluation',
            'marketplace/vouchers(/)': 'getMarketplaceVouchers',
            'marketplace/vouchers/:vouchers': 'getMarketplaceVoucher',
            'marketplace/asignaciones(/)': 'getMarketplaceAssignmentsMain',
            'marketplace/asignaciones/:assignment': 'getMarketplaceAssignment',
            'usuario(/)' : 'getUserMain',
            'usuario/:usuario': 'getUserDetail',
            'rol(/)' : 'getRoleMain',
            'rol/create': 'getRoleCreate',
            'rol/:rol/edit': 'getRoleEdit',
        },

        /**
        * Constructor Method
        */
        initialize : function ( opts ){
            // Initialize resources
            this.globalView = new app.GlobalView();

            // Roles user Resources
            this.rolesUserList = new app.RolesUserList();

            // Users role Resources
            this.usersRoleList = new app.UsersRoleList();

            // Program Resources
            this.programList = new app.ProgramList();

            // Program phases
            this.programPhasesList = new app.ProgramPhasesList();

            // Article Resources
            this.articleList = new app.ArticleList();

            // Course Resources
            this.courseList = new app.CourseList();

            // Course Themes Resources
            this.courseThemesList = new app.CourseThemeList();

            // Evaluation Resources
            this.evaluationList = new app.EvaluationList();

            // Voucher resources
            this.marketplaceVouchersView = new app.MarketplaceVouchersView();

            // Marketplace resources
            this.marketplaceAssignmentsView = new app.MarketplaceAssignmentsView();
        },

        /**
        * Start Backbone history
        */
        start: function () {
            var config = { pushState: true };

            if( document.domain.search("localhost|192.168.0.3") != '-1')
                config.root = '/administrator/public/';

            Backbone.history.start( config );
        },

        /**
        * Parse queryString to object
        */
        parseQueryString : function(queryString) {
            var params = {};
            if(queryString) {
                _.each(
                    _.map(decodeURI(queryString).split(/&/g),function(el,i){
                        var aux = el.split('='), o = {};
                        if(aux.length >= 1){
                            var val = undefined;
                            if(aux.length == 2)
                                val = aux[1];
                            o[aux[0]] = val;
                        }
                        return o;
                    }),
                    function(o){
                        _.extend(params,o);
                    }
                );
            }
            return params;
        },

        /**
        * get menu for institution
        */
        getMenuMain : function() {
            /*Menu Resources*/
            this.baseMenuView = new app.BaseMenuView();
            this.baseMenuView.render();
        },

        /**
        * show view in DetailDocumenter
        * @param String show
        */
        getDocumenter: function (documenter) {
            var parameters = {
                dataFilter: {}
            };

            this.documenterModel = new app.DocumenterModel();
            this.documenterModel.idAttribute = 'codigo_registro_fase_usuario';
            this.documenterModel.set( {'codigo_registro_fase_usuario': documenter}, {'silent':true} );

            if ( this.programDocumenterView instanceof Backbone.View ){
                this.programDocumenterView.stopListening();
                this.programDocumenterView.undelegateEvents();
            }

            this.programDocumenterView = new app.ProgramDocumenterView({ model: this.documenterModel, parameters: parameters });
            this.documenterModel.fetch();
        },

        /**
        * get program for institution
        */
        getProgramMain : function(queryString) {

            var queries = this.parseQueryString(queryString);
            queries.codigo_estado || (queries.codigo_estado = window._tp.getState['active']);

            var parameters = {
                dataFilter: queries
            };

            if ( this.programListView instanceof Backbone.View ){
                this.programListView.stopListening();
                this.programListView.undelegateEvents();
            }

            this.programListView = new app.ProgramListView( {
                collection:this.programList,
                parameters:parameters
            } );

            // Render list program
            this.programListView.trigger('getdata');
        },

        getProgramCreate: function() {
            this.programModel = new app.ProgramModel();

            if( this.programCreateEditView instanceof Backbone.View ) {
                this.programCreateEditView.stopListening;
                this.programCreateEditView.undelegateEvents;
            }

            // Render create view program
            this.programCreateEditView = new app.ProgramCreateEditView({
                model: this.programModel,
                parameters: {
                    codigo_convocatoria: ''
                }
            });

            this.programCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "descripcion_convocatoria"
            }, null), document.getElementById('description-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "terminos_convocatoria",
                requiredField: true
            }, null), document.getElementById('terms-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "contenido_aceptacion_terminos",
                requiredField: true
            }, null), document.getElementById('content-acceptance-terms-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "politicas_convocatoria",
                requiredField: true
            }, null), document.getElementById('policies-program-editor'));
        },

        getProgramEdit: function(program) {

            this.programModel = new app.ProgramModel();
            this.programModel.set( {'codigo_convocatoria': program}, {'silent':true} );

            if( this.programCreateEditView instanceof Backbone.View ) {
                this.programCreateEditView.stopListening;
                this.programCreateEditView.undelegateEvents;
            }

            // Render create view program
            this.programCreateEditView = new app.ProgramCreateEditView({
                model: this.programModel,
                collection: this.programPhasesList,
                parameters: {
                    codigo_convocatoria: program
                }
            });

            // Collection fases
            this.programPhasesList.fetch( {data: {program: program}} );

            this.programCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "descripcion_convocatoria"
            }, null), document.getElementById('description-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "terminos_convocatoria",
                requiredField: true
            }, null), document.getElementById('terms-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "contenido_aceptacion_terminos",
                requiredField: true
            }, null), document.getElementById('content-acceptance-terms-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "politicas_convocatoria",
                requiredField: true
            }, null), document.getElementById('policies-program-editor'));
        },

        /**
        * show view in DetailProgram
        * @param String show
        */
        getProgram: function (program, queryString) {

            var queries = this.parseQueryString(queryString);
            queries.tab || (queries.tab = 'inscritos');

            var parameters = {
                dataFilter: queries
            };

            this.programModel = new app.ProgramModel();
            this.programModel.idAttribute = 'codigo_convocatoria';
            this.programModel.set( {'codigo_convocatoria': program}, {'silent':true} );

            if ( this.programDetailView instanceof Backbone.View ){
                this.programDetailView.stopListening();
                this.programDetailView.undelegateEvents();
            }

            this.programDetailView = new app.ProgramDetailView({ model: this.programModel, parameters: parameters });
            this.programModel.fetch();
        },


        /**
        * get all articles
        */
        getArticleMain: function (queryString) {
            var queries = this.parseQueryString(queryString);
            queries.codigo_estado || (queries.codigo_estado = window._tp.getState['active']);

            var parameters = {
                dataFilter: queries
            };

            if ( this.articleListView instanceof Backbone.View ){
                this.articleListView.stopListening();
                this.articleListView.undelegateEvents();
            }

            this.articleListView = new app.ArticleListView( {
                collection:this.articleList,
                parameters: parameters
            } );

            // Render list program
            this.articleListView.trigger('getdata');

        },

        /**
        * article create
        */
        getArticleCreate : function(article) {
            this.articleModel = new app.ArticleModel();
            this.articleModel.set( {'codigo_contenido': article}, {'silent':true} );

            if( this.articleCreateEditView instanceof Backbone.View ) {
                this.articleCreateEditView.stopListening;
                this.articleCreateEditView.undelegateEvents;
            }
            // Render list article
            this.articleCreateEditView = new app.ArticleCreateEditView({
                model: this.articleModel,
                parameters: {
                    codigo_contenido: article
                }
            });
            this.articleCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.articleModel,
                formCreate: this.articleCreateEditView.$formCreate,
                nameField: "texto_contenido"
            }, null), document.getElementById('article-project-editor'));
        },

        /**
        * get all courses
        */
        getCourseMain: function (queryString) {

            var queries = this.parseQueryString(queryString);
            queries.codigo_estado || (queries.codigo_estado = window._tp.getState['active']);

            var parameters = {
                dataFilter: queries
            };

            if ( this.courseListView instanceof Backbone.View ){
                this.courseListView.stopListening();
                this.courseListView.undelegateEvents();
            }

            this.courseListView = new app.CourseListView({
                collection:this.courseList,
                parameters: parameters
            });

            // Render list program
            this.courseListView.trigger('getdata');
        },

        /**
        * course create
        */
        getCourseCreate : function() {
            this.courseModel = new app.CourseModel();

            // Render create view course
            this.courseCreateEditView = new app.CourseCreateEditView({
                model: this.courseModel,
                parameters: {
                    codigo_curso: ''
                }
            });

            this.courseCreateEditView.render();
        },

        /**
        * course edit
        */
        getCourseEdit : function(course) {
            this.courseModel = new app.CourseModel();
            this.courseModel.set( {'codigo_curso': course}, {'silent':true} );

            // Collection themes
            this.courseThemesList.fetch( {data: {course: course}} );

            // Render list course
            this.courseCreateEditView = new app.CourseCreateEditView({
                model: this.courseModel,
                collection: this.courseThemesList,
                parameters: {
                    codigo_curso: course
                }
            });

            this.courseCreateEditView.render();
        },

        /**
        * get evaluations for institution
        */
        getEvaluationMain : function() {

            if ( this.evaluationListView instanceof Backbone.View ){
                this.evaluationListView.stopListening();
                this.evaluationListView.undelegateEvents();
            }

            this.evaluationListView = new app.EvaluationListView( {parameters:  ''} );

            // Render list evaluation
            this.evaluationListView.render();
        },

        /**
        * show view in DetailEvaluation
        * @param String show
        */
        getEvaluation: function (evaluation, queryString) {

            this.evaluationModel = new app.EvaluationModel();
            this.evaluationModel.idAttribute = 'codigo_evaluacion_emprendimiento';
            this.evaluationModel.set( {'codigo_evaluacion_emprendimiento': evaluation}, {'silent':true} );

            if ( this.evaluationDetailView instanceof Backbone.View ){
                this.evaluationDetailView.stopListening();
                this.evaluationDetailView.undelegateEvents();
            }

            this.evaluationDetailView = new app.EvaluationDetailView({ model: this.evaluationModel, parameters: '' });
            this.evaluationModel.fetch();
        },

        /**
        * show view list Assignment
        * @param String show
        */
        getAssignmentMain: function () {

            if ( this.assignmentListView instanceof Backbone.View ){
                this.assignmentListView.stopListening();
                this.assignmentListView.undelegateEvents();
            }

            this.assignmentListView = new app.AssignmentListView({parameters: '' });
            this.assignmentListView.render();
        },

        /**
        * show view in DetailAssigment
        * @param String show
        */
        getAssignment: function (assignment) {

            this.evaluationAssignmentModel = new app.EvaluationAssignmentModel();
            this.evaluationAssignmentModel.idAttribute = 'codigo_registro_fase_usuario';
            this.evaluationAssignmentModel.set( {'codigo_registro_fase_usuario': assignment}, {'silent':true} );

            if ( this.assignmentDetailView instanceof Backbone.View ){
                this.assignmentDetailView.stopListening();
                this.assignmentDetailView.undelegateEvents();
            }

            this.assignmentDetailView = new app.AssignmentDetailView({
                model: this.evaluationAssignmentModel
            });
            this.evaluationAssignmentModel.fetch();
        },

        /**
        * get product for marketplace
        */
        getProductMain : function() {

            if ( this.MarketplaceListView instanceof Backbone.View ){
                this.MarketplaceListView.stopListening();
                this.MarketplaceListView.undelegateEvents();
            }

            this.MarketplaceListView = new app.MarketplaceListView();

            // Render list product
            this.MarketplaceListView.render();
        },

        /**
        * get Transactions for marketplace
        */
        getTransactionsMain : function() {

            if ( this.marketplaceTransactionListView instanceof Backbone.View ){
                this.marketplaceTransactionListView.stopListening();
                this.marketplaceTransactionListView.undelegateEvents();
            }

            this.marketplaceTransactionListView = new app.MarketplaceTransactionListView( {parameters: ''} );

            // Render list transactions
            this.marketplaceTransactionListView.render();
        },

        /**
        * show view in DetailAgreement
        * @param String show
        */
        getAgreement: function (agreement) {
            var parameters = {
                dataFilter: {}
            };

            this.agreementModel = new app.AgreementModel();
            this.agreementModel.idAttribute = 'codigo_acuerdo_compra';
            this.agreementModel.set( {'codigo_acuerdo_compra': agreement}, {'silent':true} );

            if ( this.agreementView instanceof Backbone.View ){
                this.agreementView.stopListening();
                this.agreementView.undelegateEvents();
            }

            this.agreementView = new app.AgreementView({ model: this.agreementModel, parameters: parameters });
            this.agreementModel.fetch();
        },

        /**
        * show view in Detail Letter of commitment
        * @param String show
        */
        getCommitment: function (commitment) {
            var parameters = {
                dataFilter: {}
            };

            this.commitmentModel = new app.CommitmentModel();
            this.commitmentModel.idAttribute = 'codigo_registro_fase_usuario';
            this.commitmentModel.set( {'codigo_registro_fase_usuario': commitment}, {'silent':true} );

            if ( this.programCommitmentView instanceof Backbone.View ){
                this.programCommitmentView.stopListening();
                this.programCommitmentView.undelegateEvents();
            }

            this.programCommitmentView = new app.ProgramCommitmentView({ model: this.commitmentModel, parameters: parameters });
            this.commitmentModel.fetch();
        },

        /**
         * get User for marketplace
         */
        getUserMain: function(){
            if ( this.userListView instanceof Backbone.View ){
                this.userListView.stopListening();
                this.userListView.undelegateEvents();
            }

            this.userListView = new app.UserListView();

            // Render list user
            this.userListView.render();
        },

        /**
        * show view list roles user
        * @param String show
        */
        getUserDetail: function (user) {
            if ( this.userDetailView instanceof Backbone.View ){
                this.userDetailView.stopListening();
                this.userDetailView.undelegateEvents();
            }

            this.userDetailView = new app.UserDetailView({
                collection: this.rolesUserList,
                parameters: {
                    userCode: user
                }
            });

            this.rolesUserList.fetch( {data: {user: user}, reset:true} );
        },

        /**
         * get Role
         */
        getRoleMain: function(){
            if ( this.roleListView instanceof Backbone.View ){
                this.roleListView.stopListening();
                this.roleListView.undelegateEvents();
            }

            this.roleListView = new app.RoleListView();

            // Render list role
            this.roleListView.render();
        },

        /**
        * role create
        */
        getRoleCreate : function() {
            this.roleModel = new app.RoleModel();

            // Render create view role
            this.roleCreateEditView = new app.RoleCreateEditView({
                model: this.roleModel,
                parameters: {
                    id: ''
                }
            });

            this.roleCreateEditView.render();
        },

        /**
        * role edit
        */
        getRoleEdit: function(role){
            this.roleModel = new app.RoleModel();
            this.roleModel.set( {'id': role}, {'silent':true} );

            // Collection permissions
            // this.roleThemesList.fetch( {data: {role: role}} );

            // Collection users
            this.usersRoleList.fetch( {data: {role: role}} );

            // Render list role
            this.roleCreateEditView = new app.RoleCreateEditView({
                model: this.roleModel,
                collection: this.usersRoleList,
                parameters: {
                    id: role
                }
            });

            // Render list program
            this.roleCreateEditView.trigger('getdata');
            // this.roleCreateEditView.render();
        },

        /**
        * get Evaluation
        */
        getMarketplaceEvaluation: function(compra){
            this.evaluationPurchaseModel = new app.EvaluationPurchaseModel();
            this.evaluationPurchaseModel.idAttribute = 'codigo_compra';
            this.evaluationPurchaseModel.set({'codigo_compra': compra}, {'silent': true});

            if(this.marketplaceEvaluationView instanceof Backbone.View){
                this.marketplaceEvaluationView.stopListening();
                this.marketplaceEvaluationView.undelegateEvents();
            }

            this.marketplaceEvaluationView = new app.MarketplaceEvaluationView({model: this.evaluationPurchaseModel});
            this.evaluationPurchaseModel.fetch();
        },

        /**
        * get marketplace assignments
        */
        getMarketplaceAssignmentsMain: function () {

            this.marketplaceAssignmentsView.render();
        },

        /**
        * get marketplace assignment detail
        */
        getMarketplaceAssignment: function (assignment) {
            this.MarketplaceAssignmentView = new app.MarketplaceAssignmentDetailView({
                parameters: {
                    codigo_registro_fase: assignment
                }
            });
            this.MarketplaceAssignmentView.render();
        },

        /**
        * get marketplace assignments
        */
        getMarketplaceVouchers: function () {

            this.marketplaceVouchersView.render();
        },

        /**
        * get marketplace voucher detail
        */
        getMarketplaceVoucher: function (vouchers) {

            this.MarketplaceVoucherView = new app.MarketplaceVoucherDetailView({
                parameters: {
                    codigo_detalle_voucher: vouchers
                }
            });
            this.MarketplaceVoucherView.render();
        }
    }) );

})(jQuery, this, this.document);

/**
* Init Class
*/

/*global*/
var app = app || {};

(function ($, window, document, undefined) {

    var InitComponent = function(){

        //Init Attributes
        $.ajaxSetup({
            cache: false,
            headers: {
                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            }
        });
    }

    InitComponent.prototype = {

        /**
        * Constructor or Initialize Method
        */
        initialize: function () {
            //Initialize
            this.initApp();
            this.select2Trigger();
            this.datepickerTrigger();
            this.autosizeTrigger();
            this.icheckTrigger();
            this.validateForm();
            this.editingForm();
            this.configSidemenu();
			this.disabledButton();
			this.configEllipsis();
			this.configCollapse();
			this.configNestable();
			this.spinnerTrigger();
			this.multiselectTrigger();
        },

        /**
        * Init Backbone Application
        */
        initApp: function () {
            window.app.AppRouter.start();
        },

        /**
        * icheck trigger plugin
        */
        icheckTrigger: function () {
            var config = {
                'table input[type=checkbox], table input[type=radio]': {
                    checkboxClass: 'icheckbox_flat-green',
                    radioClass: 'iradio_flat-green'
                },
                'input.flat': {
                    checkboxClass: 'icheckbox_flat-green',
                    radioClass: 'iradio_flat-green'
                }
            };

            for (var selector in config) {

                $(selector).each(function (index, el) {
                    var $el = $(el);

                    if($el.data('iCheck') == undefined) {
                        $el.iCheck(config[selector]);
                    }
                });
            }
        },

        /**
        * init select2 plugin
        */
        select2Trigger: function () {

			var _this = this,
				config = {
				  '.choice-select' : {language:"es", placeholder:'Seleccione una opción'},
				  '.choice-select-deselect'  : {language:"es", placeholder:'Seleccione una opción', allowClear: true},
				  '.choice-select-no-single' : {},
				  '.choice-select-multiple': {},
				  '.choice-select-autocomplete': {
					language: "es",
					placeholder:'Seleccione una opción',
					ajax: {
                        delay: 250,
                        // type: "GET",
						data: function (params) {
                            return {
								q: params.term,
								page: params.page,
                                denied:  $(this).data('denied'),
                                lang:  $(this).data('lang')
							};
						},
						processResults: function (data, params) {
							params.page = params.page || 1;
							return {
								results: data,
								pagination: {
									more: (params.page * 30) < data.total_count
								}
							};
						},
						escapeMarkup: function (markup) { return markup; },
						cache: true,
						minimumInputLength: 1
					}
				  }
				};

			// Instance selects to choice plugin
			for (var selector in config){

				$(selector).each(function(index, el) {
					var $el = $(el);

					if( $el.data('select2') == undefined ){
						$el.select2(config[selector]);

						$el.on('select2:open', function (evt) {
							var elSelect = $(evt.target);
							var w = elSelect.next('.select2-container').css('width');

							$('.select2-dropdown').css('min-width', w);
						});

                        // set default option
                        if(selector == '.choice-select-autocomplete') {

                            var initialId = $el.data('initial-value');
                            var $option = null;

                            if(initialId) {
                                var ajaxOptions = $el.data('select2').dataAdapter.ajaxOptions;

                                $option = $('<option selected>Loading...</option>').val(initialId);
                                $el.append($option).trigger('change');

                                $.get( ajaxOptions.url, {id:initialId}, function(data) {
                                    $option.text(data[0].text).val(data[0].id);
                                    $option.removeData();
                                    $el.trigger('change');
                                });
                            }
                        }
					}
				});
			}
		},


        /**
        * Trigger datepicker plugin
        */
        datepickerTrigger: function () {

            var config = {
                '.datepicker' : {
                    startDate: new Date(),
                    singleDatePicker: true,
                    autoUpdateInput: false,
                    locale: {
                        format: 'YYYY-MM-DD',
                        cancelLabel: 'Clear'
                    }
                }
            };

            $('.datepicker').on('apply.daterangepicker', function(ev, picker) {
                $(this).val(picker.startDate.format('YYYY-MM-DD'));
            });

            $('.datepicker').on('cancel.daterangepicker', function(ev, picker) {
                $(this).val('');
            });

            // set Date Range Picker
            for (var selector in config){
                $(selector).each(function(index, el) {
                    var $el = $(el);
                    if( $el.data('daterangepicker') === undefined ){
                        $el.daterangepicker(config[selector]);

                        $el.on('apply.daterangepicker', function (ev, picker) {
                            $el.parsley().validate();
                        });
                    }
                });
            }
        },

        /**
        * Trigger autosize plugin
        */
        autosizeTrigger: function () {

            autosize($('.resizable_textarea'));
        },

        /**
        * validate forms
        */
        validateForm: function () {
            // initialize the function
            _.extend(validator.message, {
                invalid         : 'campo incorrecto',
                empty           : 'campo obligatorio',
                min             : 'el campo es muy corto',
                max             : 'el campo es muy largo',
                number_min      : 'demasiado bajo',
                number_max      : 'demasiado alto',
                url             : 'URL incorrecta',
                number          : 'no es un numero',
                email           : 'dirección de email incorrecta',
                email_repeat    : 'los emails no coinciden',
                password_repeat : 'las contraseñas no coinciden',
                repeat          : 'no coincide',
                complete        : 'El campo no esta completo',
                select          : 'por favor seleccione una opción'
            });

            // validate a field on "blur" event, a 'select' on 'change' event & a '.reuired' classed multifield on 'keyup':
            $(document)
                .on('blur', 'form:not([data-parsley-validate]) input[required], form:not([data-parsley-validate]) input.optional, form:not([data-parsley-validate]) select.required', validator.checkField)
                .on('change', 'form:not([data-parsley-validate]) select.required', validator.checkField)
                .on('keypress', 'form:not([data-parsley-validate]) input[required][pattern]', validator.checkField);

            $(document).on('keyup blur', '.multi.required input', function() {
                validator.checkField.apply( $(this).siblings().last()[0] );
            });

            // validate with parsleyjs
            if( _.has($.fn, 'parsley') ) {
                // excluded and include fields for validation
                window.Parsley.options['excluded'] = 'input[type=button], input[type=submit], input[type=reset], :not([name])';
                window.Parsley.options['inputs'] = 'input, textarea, select, input[type=hidden], :hidden';

                $.listen('parsley:field:validate', function(event) {
                    var $parentForm = event.$element.closest('form');

                    validateFront($parentForm);
                });
                $(document)
                    .on('click', 'form:submit', function (event) {
                        var $parentForm = $(event.target).closest('form');

                        $parentForm.parsley().validate();
                        validateFront($parentForm);
                    })
                    .on('blur', 'form input[required], form textarea[required], form select[required]', function (event) {
                        var $fieldValid = $(event.target);

                        $fieldValid.parsley().validate();
                    })
                    .on('change', 'form select[required]', function (event) {
                        var $fieldValid = $(event.target);

                        $fieldValid.parsley().validate();
                    })
                    .on('keypress', 'form input[required][pattern]', function (event) {
                        var $fieldValid = $(event.target);

                        $fieldValid.parsley().validate();
                    });

                var validateFront = function($form) {
                    if ( true === $form.parsley().isValid() ) {
                        $('.bs-callout-info').removeClass('hidden');
                        $('.bs-callout-warning').addClass('hidden');
                    } else {
                        $('.bs-callout-info').addClass('hidden');
                        $('.bs-callout-warning').removeClass('hidden');
                    }
                };
                try {
                    hljs.initHighlightingOnLoad();
                } catch (err) {}
            }
        },

        /**
        * Trigger wysiwyg plugin
        */
        wysiwygTrigger: function () {

            function initToolbarBootstrapBindings() {
              var fonts = ['Serif', 'Sans', 'Arial', 'Arial Black', 'Courier',
                  'Courier New', 'Comic Sans MS', 'Helvetica', 'Impact', 'Lucida Grande', 'Lucida Sans', 'Tahoma', 'Times',
                  'Times New Roman', 'Verdana'
                ],
                fontTarget = $('[title=Font]').siblings('.dropdown-menu');
              $.each(fonts, function(idx, fontName) {
                fontTarget.append($('<li><a data-edit="fontName ' + fontName + '" style="font-family:\'' + fontName + '\'">' + fontName + '</a></li>'));
              });
              $('a[title]').tooltip({
                container: 'body'
              });
              $('.dropdown-menu input').click(function() {
                  return false;
                })
                .change(function() {
                  $(this).parent('.dropdown-menu').siblings('.dropdown-toggle').dropdown('toggle');
                })
                .keydown('esc', function() {
                  this.value = '';
                  $(this).change();
                });

              $('[data-role=magic-overlay]').each(function() {
                var overlay = $(this),
                  target = $(overlay.data('target'));
                overlay.css('opacity', 0).css('position', 'absolute').offset(target.offset()).width(target.outerWidth()).height(target.outerHeight());
              });

              if ("onwebkitspeechchange" in document.createElement("input")) {
                var editorOffset = $('#editor').offset();

                $('.voiceBtn').css('position', 'absolute').offset({
                  top: editorOffset.top,
                  left: editorOffset.left + $('#editor').innerWidth() - 35
                });
              } else {
                $('.voiceBtn').hide();
              }
            }

            function showErrorAlert(reason, detail) {
              var msg = '';
              if (reason === 'unsupported-file-type') {
                msg = "Unsupported format " + detail;
              } else {
                console.log("error uploading file", reason, detail);
              }
              $('<div class="alert"> <button type="button" class="close" data-dismiss="alert">&times;</button>' +
                '<strong>File upload error</strong> ' + msg + ' </div>').prependTo('#alerts');
            }

            initToolbarBootstrapBindings();

            $('#editor').wysiwyg({
              fileUploadError: showErrorAlert
            });

            window.prettyPrint;
            prettyPrint();
        },

        /**
		* functionality of editable form
		*/
		editingForm: function () {

			$(document).on('click', '.editable-item .field-for-edit > p, .editable-item .field-for-edit .prepared-to-edit', function (event) {
				event.preventDefault();

				var $fieldEditing = $(event.currentTarget);
				$fieldEditing.parents('.editable-item').addClass('editing');
				$fieldEditing.parents('.editable-item').find('.edit-field-text').focus();
			});

            $(document).on('click', '.editable-item .edit-field-button', function(event) {
				event.preventDefault();

				var $fieldButton = $(event.currentTarget);
				$fieldButton.parents('.editable-item').addClass('editing');
				$fieldButton.parents('.editable-item').find('.edit-field-text').focus();
			});

			$(document).on('keydown', '.field-editing .edit-field-text', function(event) {

				if (event.which === 27 || event.type == 'focusout' ) {

					var $fieldOut = $(event.target);
					$fieldOut.parents('.editable-item').removeClass('editing');
				}
			});

			$(document).on('click', '.editable-item .close-editing', function (event) {
				event.preventDefault();

				var $fieldOut = $(event.currentTarget);
				$fieldOut.parents('.editable-item').removeClass('editing');
			});
		},

        /**
        * config side menu
        */
        configSidemenu: function () {
            if(Backbone && Backbone.history) {
                window.CURRENT_URL = window.Misc.urlFull( Backbone.history.fragment.split('/', 2).join('/') );
            }
        },

        /**
		* disabled button
		*/
		disabledButton: function () {
			$(document).on('click focus', 'button.disabled, .button.disabled, a.disabled', null, function(e) {

				e.preventDefault();
				e.stopPropagation();
				e.stopImmediatePropagation();

				return false;
			});
		},

        /**
		* Trigger Ellipsis plugin config
		*/
		configEllipsis: function () {
			var config = {
				'.ellipsis': {}
			};

			for (var selector in config) {

				$(selector).each(function(index, el) {
					var $el = $(el);

					if( $el.data('dotdotdot') == undefined ){
						$el.dotdotdot(config[selector]);
					}
				});
			}
		},

        /**
        * Trigger Collapse config
        */
        configCollapse: function () {
            $(document).on('show.bs.collapse', function (e) {
                $(e.target).parent().find('.collaps-arrow').removeClass('fa-chevron-right')
                $(e.target).parent().find('.collaps-arrow').addClass('fa-chevron-down')
			});

            $(document).on('hide.bs.collapse', function (e) {
                $(e.target).parent().find('.collaps-arrow').removeClass('fa-chevron-down')
                $(e.target).parent().find('.collaps-arrow').addClass('fa-chevron-right')
			});
        },

        /*
        * Nestable config
        */
        configNestable: function () {
            $('.dd').nestable();
        },

        multiselectTrigger: function () {

            var setPostXhr = function (toUrl, sendData, method) {
                toUrl || (toUrl = '');
                method || (method = 'POST');
                sendData || (sendData = {});

                $.ajax({
                    method: method,
                    url: toUrl,
                    data: {id: id, data: sendData},
                    success: function(data) {
                        // response success or error
                        if( data.success !== undefined ){
                            if( data.success ){
                                window.Misc.showAlertBox({
                                    text: data.message,
                                    type: 'success',
                                    closeTime: 3000
                                });
                            }else{
                                window.Misc.showAlertBox({
                                    text: data.errors,
                                    type: 'alert',
                                    closeTime: 3000
                                });
                            }
                        }
                    }
                });
            }

            var id, toUrl,
                sendData = {};

            var config = {
                '.keepOrder' : {
                    keepOrder: true,
                    afterSelect: function(values){
                        toUrl = $('#my-select').data('add-url');
                        sendData.data_id = $('#my-select').data('id');
                        sendData.option_id = values;
                        setPostXhr(toUrl, sendData);
                    },
                    afterDeselect: function(values){
                        toUrl = $('#my-select').data('remove-url');
                        sendData.data_id = $('#my-select').data('id');
                        sendData.option_id = values;
                        method = 'DELETE';
                        setPostXhr(toUrl, sendData, method);
                    }
                },
                '.selectableOptgroup' : {
                    selectableOptgroup: true
                }
            };

            for (var selector in config) {
				$(selector).each(function(index, el) {
                    var $el = $(el);
                    if( $el.data('multiSelect') === undefined ){
                        $el.multiSelect(config[selector]);
                    }
                });
            }
        },

        /**
		* spinner for text fields
		*/
		spinnerTrigger: function () {
			var config = {
				'.spinner-currency' : {
					step: 5,
					start: 1000,
					min: 0,
					numberFormat: "C",
					culture: 'es-CO',
					currency: 'COP'
				},
				'.spinner-quantity': {
					step: 1,
					start: 1,
					min: 0,
					numberFormat: "n"
				}
			};

			for (var selector in config) {

				$(selector).each(function(index, el) {

					// var $el = $(el);
					// var spinner = {};
                    //
					// if( !$el.spinner( "instance" ) ) {
					// 	spinner = $el.spinner(config[selector]);
                    //
					// 	if( $el.val() == '' )
					// 		spinner.spinner( "value", 0 );
                    //
					// 	// set currency mask to spinner
					// 	if( $el.hasClass('spinner-currency') && _.has($.fn, 'inputmask') ) {
					// 		$el.inputmask({
					// 			radixPoint: ",",
					// 			alias: 'currencySubmit'
					// 		})
					// 	}
					// }else if( $el.val() == '' ) {
					// 	$el.spinner( "value", 0 );
					// }
                    //
					// // if no change
					// if( $el.hasClass('no-change') ) {
                    //
					// 	$el.focus(function () {
					// 		// $(this).blur();
					// 	});
                    //
					// 	$el.on("keydown", function (event) {
					// 		event.preventDefault();
					// 	});
					// }
				});
			}
		},
    };

    // load plugin currency
    // --------------------
    !(function () {
        window.copCurrencyF = wNumb({
            mark: ',',
            thousand: '.',
            decimals: 0,
            prefix: '$',
            negativeBefore: '- '
        });
        window.dolarCurrencyF = wNumb({
            mark: '.',
            thousand: ',',
            decimals: 0,
            prefix: 'USD ',
            negativeBefore: '- '
        });
    })();

    //Init App Components
    //-----------------------
    $(function() {
        window.initComponent = new InitComponent();
        window.initComponent.initialize();
    });

})(jQuery, this, this.document);

/**
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

var CURRENT_URL = window.location.href.split('?')[0],
    $BODY = $('body'),
    $MENU_TOGGLE = $('#menu_toggle'),
    $SIDEBAR_MENU = $('#sidebar-menu'),
    $SIDEBAR_FOOTER = $('.sidebar-footer'),
    $LEFT_COL = $('.left_col'),
    $RIGHT_COL = $('.right_col'),
    $NAV_MENU = $('.nav_menu'),
    $FOOTER = $('footer');

// Sidebar
$(document).ready(function() {
    // TODO: This is some kind of easy fix, maybe we can improve this
    var setContentHeight = function () {
        // reset height
        $RIGHT_COL.css('min-height', $(window).height());

        var bodyHeight = $BODY.outerHeight(),
            footerHeight = $BODY.hasClass('footer_fixed') ? 0 : $FOOTER.height(),
            leftColHeight = $LEFT_COL.eq(1).height() + $SIDEBAR_FOOTER.height(),
            contentHeight = bodyHeight < leftColHeight ? leftColHeight : bodyHeight;

        // normalize content
        contentHeight -= $NAV_MENU.height() + footerHeight;

        $RIGHT_COL.css('min-height', contentHeight);
    };

    $SIDEBAR_MENU.find('a').on('click', function(ev) {
        var $li = $(this).parent();

        if ($li.is('.active')) {
            $li.removeClass('active active-sm');
            $('ul:first', $li).slideUp(function() {
                setContentHeight();
            });
        } else {
            // prevent closing menu if we are on child menu
            if (!$li.parent().is('.child_menu')) {
                $SIDEBAR_MENU.find('li').removeClass('active active-sm');
                $SIDEBAR_MENU.find('li ul').slideUp();
            }
            
            $li.addClass('active');

            $('ul:first', $li).slideDown(function() {
                setContentHeight();
            });
        }
    });

    // toggle small or large menu
    $MENU_TOGGLE.on('click', function() {
        if ($BODY.hasClass('nav-md')) {
            $SIDEBAR_MENU.find('li.active ul').hide();
            $SIDEBAR_MENU.find('li.active').addClass('active-sm').removeClass('active');
        } else {
            $SIDEBAR_MENU.find('li.active-sm ul').show();
            $SIDEBAR_MENU.find('li.active-sm').addClass('active').removeClass('active-sm');
        }

        $BODY.toggleClass('nav-md nav-sm');

        setContentHeight();
    });

    // check active menu
    $SIDEBAR_MENU.find('a[href="' + CURRENT_URL + '"]').parent('li').addClass('current-page');

    $SIDEBAR_MENU.find('a').filter(function () {
        return this.href == CURRENT_URL;
    }).parent('li').addClass('current-page').parents('ul').slideDown(function() {
        setContentHeight();
    }).parent().addClass('active');

    // recompute content when resizing
    $(window).smartresize(function(){  
        setContentHeight();
    });

    setContentHeight();

    // fixed sidebar
    if ($.fn.mCustomScrollbar) {
        $('.menu_fixed').mCustomScrollbar({
            autoHideScrollbar: true,
            theme: 'minimal',
            mouseWheel:{ preventDefault: true }
        });
    }
});
// /Sidebar

// Panel toolbox
$(document).ready(function() {
    $('.collapse-link').on('click', function() {
        var $BOX_PANEL = $(this).closest('.x_panel'),
            $ICON = $(this).find('i'),
            $BOX_CONTENT = $BOX_PANEL.find('.x_content');
        
        // fix for some div with hardcoded fix class
        if ($BOX_PANEL.attr('style')) {
            $BOX_CONTENT.slideToggle(200, function(){
                $BOX_PANEL.removeAttr('style');
            });
        } else {
            $BOX_CONTENT.slideToggle(200); 
            $BOX_PANEL.css('height', 'auto');  
        }

        $ICON.toggleClass('fa-chevron-up fa-chevron-down');
    });

    $('.close-link').click(function () {
        var $BOX_PANEL = $(this).closest('.x_panel');

        $BOX_PANEL.remove();
    });
});
// /Panel toolbox

// Tooltip
$(document).ready(function() {
    $('[data-toggle="tooltip"]').tooltip({
        container: 'body'
    });
});
// /Tooltip

// Progressbar
if ($(".progress .progress-bar")[0]) {
    $('.progress .progress-bar').progressbar();
}
// /Progressbar

// Switchery
$(document).ready(function() {
    if ($(".js-switch")[0]) {
        var elems = Array.prototype.slice.call(document.querySelectorAll('.js-switch'));
        elems.forEach(function (html) {
            var switchery = new Switchery(html, {
                color: '#26B99A'
            });
        });
    }
});
// /Switchery

// iCheck
$(document).ready(function() {
    if ($("input.flat")[0]) {
        $(document).ready(function () {
            $('input.flat').iCheck({
                checkboxClass: 'icheckbox_flat-green',
                radioClass: 'iradio_flat-green'
            });
        });
    }
});
// /iCheck

// Table
$('table input').on('ifChecked', function () {
    checkState = '';
    $(this).parent().parent().parent().addClass('selected');
    countChecked();
});
$('table input').on('ifUnchecked', function () {
    checkState = '';
    $(this).parent().parent().parent().removeClass('selected');
    countChecked();
});

var checkState = '';

$('.bulk_action input').on('ifChecked', function () {
    checkState = '';
    $(this).parent().parent().parent().addClass('selected');
    countChecked();
});
$('.bulk_action input').on('ifUnchecked', function () {
    checkState = '';
    $(this).parent().parent().parent().removeClass('selected');
    countChecked();
});
$('.bulk_action input#check-all').on('ifChecked', function () {
    checkState = 'all';
    countChecked();
});
$('.bulk_action input#check-all').on('ifUnchecked', function () {
    checkState = 'none';
    countChecked();
});

function countChecked() {
    if (checkState === 'all') {
        $(".bulk_action input[name='table_records']").iCheck('check');
    }
    if (checkState === 'none') {
        $(".bulk_action input[name='table_records']").iCheck('uncheck');
    }

    var checkCount = $(".bulk_action input[name='table_records']:checked").length;

    if (checkCount) {
        $('.column-title').hide();
        $('.bulk-actions').show();
        $('.action-cnt').html(checkCount + ' Records Selected');
    } else {
        $('.column-title').show();
        $('.bulk-actions').hide();
    }
}

// Accordion
$(document).ready(function() {
    $(".expand").on("click", function () {
        $(this).next().slideToggle(200);
        $expand = $(this).find(">:first-child");

        if ($expand.text() == "+") {
            $expand.text("-");
        } else {
            $expand.text("+");
        }
    });
});

// NProgress
if (typeof NProgress != 'undefined') {
    $(document).ready(function () {
        NProgress.start();
    });

    $(window).load(function () {
        NProgress.done();
    });
}
/**
 * Resize function without multiple trigger
 * 
 * Usage:
 * $(window).smartresize(function(){  
 *     // code here
 * });
 */
(function($,sr){
    // debouncing function from John Hann
    // http://unscriptable.com/index.php/2009/03/20/debouncing-javascript-methods/
    var debounce = function (func, threshold, execAsap) {
      var timeout;

        return function debounced () {
            var obj = this, args = arguments;
            function delayed () {
                if (!execAsap)
                    func.apply(obj, args);
                timeout = null; 
            }

            if (timeout)
                clearTimeout(timeout);
            else if (execAsap)
                func.apply(obj, args);

            timeout = setTimeout(delayed, threshold || 100); 
        };
    };

    // smartresize 
    jQuery.fn[sr] = function(fn){  return fn ? this.bind('resize', debounce(fn)) : this.trigger(sr); };

})(jQuery,'smartresize');
//# sourceMappingURL=app.js.map
=======
function countChecked(){"all"===checkState&&$(".bulk_action input[name='table_records']").iCheck("check"),"none"===checkState&&$(".bulk_action input[name='table_records']").iCheck("uncheck");var e=$(".bulk_action input[name='table_records']:checked").length;e?($(".column-title").hide(),$(".bulk-actions").show(),$(".action-cnt").html(e+" Records Selected")):($(".column-title").show(),$(".bulk-actions").hide())}!function(e){"function"==typeof define&&define.amd?define(["jquery",window,window.document],e):"object"==typeof module&&module.exports?window?exports=module.exports=e(window.jQuery,window,window.document):global?exports=module.exports=e({},this,this.document):exports=module.exports=e({},this,{}):window.Misc=e(jQuery,window,window.document)}(function(e,t,i,r){var o={formToJson:function(t){var i={},o=[];return o=e.prototype.isPrototypeOf(t)?t.serializeArray():e(t).serializeArray(),e.each(o,function(){i[this.name]!==r?(i[this.name].push||(i[this.name]=[i[this.name]]),i[this.name].push(this.value||"")):i[this.name]=this.value||""}),i},ajaxHandler:function(t,i){var r,o={type:"post",url:"index.php",data:i,async:!1,success:function(e){r=e},error:function(e,t,i){}};return t=e.extend({},o,t),e.ajax(t),r},validateEmptyFields:function(t,i,r){return e.each(t,function(e,t){null!=i[t]&&""!=i[t]||r.push(t)}),r},validateEmptyObjectAttrs:function(t,i){return e.each(t,function(e,t){null!=t&&""!=t||i.push(e)}),i},justNumbers:function(e){var t=/^\d+$/,i=new RegExp(t);return"undefined"!=typeof e&&i.test(e)},justLetters:function(e){var t=/^[ñA-Za-z _]*[ñA-Za-z][ñA-Za-z _]*$/,i=new RegExp(t);return"undefined"!=typeof e&&i.test(e)},latinToAnglo:function(e,t,i,r,o){return"undefined"!=typeof o&&null!=o||(o=""),e=e.replace(/[ÀÁÂÃÄÅ]/,"A"),e=e.replace(/[àáâãäå]/,"a"),e=e.replace(/[ÈÉÊË]/,"E"),e=e.replace(/[èéêë]/,"e"),e=e.replace(/[íìîï]/,"i"),e=e.replace(/[ÍÌÎÏ]/,"I"),e=e.replace(/[óòôö]/,"o"),e=e.replace(/[ÒÓÔÖ]/,"O"),e=e.replace(/[úùûü]/,"u"),e=e.replace(/[ÚÙÛÜ]/,"U"),e=e.replace(/[çÇ]/,"c"),e=e.replace(/[ñ]/,"n"),e=e.replace(/[Ñ]/,"N"),t||(e=e.replace(/[1234567890]/g,"")),i||(e=e.replace(/[&\/\\#,+()$~%.'":*?<>{}]/g,"")),r||(e=e.replace(/[  ]/g,o)),e},isEmail:function(e){var t=/^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;return t.test(e)},setCountdown:function(t){function i(){return t.count=t.count-1,t.count<=t.limit?(clearInterval(r),void(null!==t.callback&&t.callback.call())):void e(t.selector).text(t.count)}var r=setInterval(i,1e3)},humanCountDown:function(t){function i(){t.duration=t.duration-t.interval;var i=moment(t.duration).format("mm:ss");return t.duration<t.limit?(clearInterval(r),void(null!==t.callback&&t.callback.call())):void e(t.selector).text(i)}var r=setInterval(i,1e3)},showNotification:function(t,i,r){var o=e("<div>"),n=e("<span>"),a=e("<i>");if(n.html(i),o.addClass("global-notification"),o.addClass(t),o.css("display","none"),o.append(a),o.append(n),e("body").append(o),e(".global-notification").fadeIn(),this.closeOnClickOut(o[0],!0),0!=r)return void setTimeout(function(){e(".global-notification").fadeOut("normal",function(){e(this).remove()})},r)},isEmptyObject:function(e){var t=Object.prototype.hasOwnProperty;if(null==e)return!0;if(e.length&&e.length>0)return!1;if(0===e.length)return!0;for(var i in e)if(t.call(e,i))return!1;return!0},closeOnClickOut:function(t,r,o){r=!1,e(i).mouseup(function(i){e(t).is(":visible")&&0===e(t).has(i.target).length&&(r?e(t).fadeOut("normal",function(){e(this).remove()}):e(t).fadeOut(),null!=o&&o.call())})},numberDots:function(e){for(var t=new String(e),i="";t.length>3;)i="."+t.substr(t.length-3)+i,t=t.substring(0,t.length-3);return i=t+i},clearAllIntervals:function(){for(var e=t.setInterval("",9999),i=1;i<e;i++)t.clearInterval(i)},showModalWindow:function(t){if("Object"!==!{}.toString.call(t).slice(8,-1)){var i='<div class="modal-over-screen"></div><div class="box-modal-single">';i+='<a href="../images" class="close-modal-button"></a>',typeof t.title!=r&&(i+='<h4 class="title-modal-single">'+t.title+"</h4>"),i+='<div class="content-modal-single">'+t.content+"</div>",i+="</div>",e("body ").append(i),e(".box-modal-pqr").css({display:"none",position:"fixed","z-index":"99999",left:"50%",top:"50%",width:t.width-28,height:t.height-28,"margin-left":"-"+t.width/2+"px","margin-top":"-"+t.height/2+"px"}),e(".modal-over-screen").css({display:"none",position:"fixed",top:"0",left:"0",width:"100%",height:"100%","z-index":"9999","background-color":"rgba(0, 0, 0, 0.5)",color:"#FFF"}),e(".content-modal-pqr").css({width:"100%",height:"100%"}),e(".titulo-modal-pqr").css({"text-align":"left",margin:"0px",padding:"0px","font-family":"Open Sans","font-style":"italic","font-weight":"bold","font-size":"16px",color:"#E02229"}),e(".modal-over-screen").fadeIn(),e(".box-modal-pqr").fadeIn(),this.closeModalWindow(),"undefined"!=typeof callback&&callback.call()}},closeModalWindow:function(){var t=function(){e(this).remove()};e(i).ready(function(){e("body").delegate(".close-modal-button","click",function(i){i.preventDefault(),e(".content-modal-pqr").html(""),e(".modal-over-screen").fadeOut("normal",t),e(".box-modal-pqr").fadeOut("normal",t)}),e("body").delegate(".modal-over-screen","click",function(i){e(".content-modal-pqr").html(""),e(".modal-over-screen").fadeOut("normal",t),e(".box-modal-pqr").fadeOut("normal",t)})}),e(i).keyup(function(i){var r=i.which||i.keyCode;27==r&&(e(".content-modal-pqr").html(""),e(".modal-over-screen").fadeOut("normal",t),e(".box-modal-pqr").fadeOut("normal",t))})},_closeModalWindow:function(){e(".box-modal-pqr .body").html(""),e(".modal-over-screen").fadeOut(),e(".box-modal-pqr").fadeOut()},htmlEntities:function(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")},jsonToObject:function(e){e=e.replace(/'/g,'"');var i=JSON.parse(e,function(e,i){var r;return i&&"object"==typeof i&&(r=i.type,"string"==typeof r&&"function"==typeof t[r])?new t[r](i):i});return i},randomFrom:function(e,t){var i,r,o=0,n=e.length;if(n)for(;--n&&o++<t;)r=Math.floor(Math.random()*(n-1)),i=e[r],e[r]=e[n],e[n]=i;return e.slice(-t)},customizeDate:function(){Date.prototype.getHoursTwoDigits=function(){var e=this.getHours();return e<10?"0"+e.toString():e.toString()},Date.prototype.getMinutesTwoDigits=function(){var e=this.getMinutes();return e<10?"0"+e.toString():e.toString()}},redirect:function(e){e!=r&&""!=e&&this.isUrl(e)?t.location=e:t.location.reload()},shuffle:function(e){for(var t,i,r=e.length-1;r>0;r--)t=Math.floor(Math.random()*(r+1)),i=e[r],e[r]=e[t],e[t]=i;return e},rtrim:function(e,t){if(null===e||e===r)return e;t||(t="\\s|\\&nbsp;");var i=new RegExp("("+t+")*$","g");return e.toString().replace(i,"")},ltrim:function(e,t){if(null===e||e===r)return e;t||(t="\\s|\\&nbsp;");var i=new RegExp("^("+t+")*","g");return e.toString().replace(i,"")},trim:function(e,t){return t||(t="\\s|\\&nbsp;"),this.ltrim(this.rtrim(e,t),t)},isUrl:function(e){var t=/^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+(\/(.)*)?(\?(.)*)?/i;return t.test(e)},pullUrl:function(e){var t=/((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi,i=t.exec(e);return"Array"==={}.toString.call(i).slice(8,-1)?i[0]:i},urlWrapLink:function(e){var t=/((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi;return e.replace(t,'<a href="$&" target="_blank">$&</a>')},setSpinner:function(t,i){if(i||(i=""),t){var r=e(t).find(".wrapper-spinner").length?e(t).find(".wrapper-spinner"):e('<div class="wrapper-spinner">');r.html('<div class="inner-spinner"></div>'),i.length&&r.find("> .inner-spinner").prepend("<p>"+i+"</p>"),r.appendTo(t),r.each(function(t,i){var r=e(i).parent(),o=r.outerWidth(!0);r.outerHeight(!0);e(i).css({display:"block",position:"absolute",top:"0px",left:"0px",width:o,"min-height":"30px",height:"100%","z-index":"1006"}).find(".inner-spinner").css({display:"block",position:"absolute",top:"50%",left:"50%","margin-left":function(t){return"-"+e(this).outerWidth(!0)/2+"px"},"margin-top":function(t){return"-"+e(this).outerHeight(!0)/2+"px"}}).end().parent().css({position:function(e,t){var i=t;return"static"==i&&(i="relative"),i},"min-height":function(t){return e(i).css("min-height")}})})}},removeSpinner:function(t){t||(t={});var i={time:0,callback:null,wrap:"body",direct:!1},r={};r=e.extend({},i,t);var o=r.direct&&r.wrap?"> .wrapper-spinner":".wrapper-spinner",n=null;n=e.prototype.isPrototypeOf(r.wrap)?r.wrap.find(o):r.wrap?e(r.wrap).find(o):e(o),setTimeout(function(){n.remove(),"Function"==={}.toString.call(r.callback).slice(8,-1)&&r.callback.call()},r.time)},convertVideoEmbed:function(t,i){t=this.trim(t),i||(i="default");var r=!1;if(!this.isUrl(t))return"";var o=null,n={youtube:function(e){switch(o=/watch\?v\=/gi,e.toLowerCase()){case"videoid":o=/^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}youtube\.com\/(watch\?v=|v\/|embed\/)/i;break;case"watch":o=/(v\/|u\/\w\/|embed\/|\&v=)/gi;break;case"embed":o||(o=o);break;default:o=""}var i={embed:"embed/",swfobject:"v/",videoid:"","default":"embed/",watch:"watch?v="};t=t.replace(o,i[e])},"youtu.be":function(e){switch(o=/^http[s]?:\/\/youtu\.be\/([\w]+)/gi,e.toLowerCase()){case"videoid":o=/^(http[s]?:\/\/youtu\.be\/)/gi;break;case"embed":o||(o=o);break;default:o=""}var i={embed:"https://www.youtube.com/embed/$1",swfobject:"https://www.youtube.com/v/$1",videoid:"","default":"https://www.youtube.com/embed/$1",watch:"https://www.youtube.com/watch?v=$1"};t=t.replace(o,i[e])},vimeo:function(e){},"default":function(e){}};return e.each(n,function(e,o){t.search(e)!==-1&&(n[e](i),r=!0)}),r||n["default"](i),t},formatDateSpanish:function(e,t){"undefined"==typeof t&&(t=!1);var i=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];if(!e instanceof Date)return!1;var r=e.getDate(),o=e.getMonth(),n=e.getFullYear(),a=i[o]+" "+r+" de "+n;if(t){var s=r,c=o+1,l=n;1==s.length&&(s="0"+s),1==c.length&&(c="0"+c),a=l+"-"+c+"-"+s}return a},urlFull:function(e){if(!this.isUrl(i.url)||this.isUrl(e))return e;e||(e="");var t=/^\//;return t.test(e)||(e="/"+e),i.url+e},urlPlatform:function(e){if(!this.isUrl(i.url)||this.isUrl(e))return e;e||(e="");var t=/^\//;return t.test(e)||(e="/"+e),i.platform+e},showAlertBox:function(t){t||(t={});var i={title:!1,text:"",wrapper:"body",type:"",close:!0,closeTime:0,speedOpen:"slow",speedClose:"slow"},r={};r=e.extend({},i,t),new PNotify({title:r.title,text:r.text,type:r.type,hide:r.close,styling:"bootstrap3",onShow:function(e,t){setTimeout(t.remove,r.closeTime)}})},anchorJumpTo:function(i){i||(i={});var r={parentDelegate:"body",anchorLink:"",duration:500,easing:"swing",complete:null,gutter:0},o={};o=e.extend({},r,i);var n="";n=e.prototype.isPrototypeOf(o.parentDelegate)?o.parentDelegate:e(o.parentDelegate),n.on("click",o.anchorLink,function(i){i.preventDefault(),$target=e(e(this).attr("href")),navigator.userAgent.match(/(iPod|iPhone|iPad|Android)/)?t.scrollTo(0,$target.offset().top+o.gutter):e("html, body").animate({scrollTop:$target.offset().top+o.gutter+"px"},{duration:o.duration,easing:o.easing,complete:o.complete})})},strToBool:function(e){return/^(true|1)$/i.test(e.toString())},stripTags:function(e,t){if(t||(t="a-z0-9"),null===e||e===r)return e;var i=new RegExp("(<\\?["+t+"]*(\\s[^>]*)?\\?(>|$)|<!\\[["+t+"]*\\[|\\]\\]>|<!DOCTYPE[^>]*?(>|$)|<\\!\\-\\-[\\s\\S]*?(\\-\\->|$)|<["+t+"\\?\\!\\/](["+t+"\\_\\:\\.])*(\\s[^>]*)?(>|$))","gi");return e.replace(i,"")},strToNickname:function(e,t){return t||(t="@"),t+e},showMore:function(t){t||(t={});var r={parentDelegate:i,container:".container-more",maxlen:150,toggle:!1},o={};o=e.extend({},r,t);var n="",a="",s="",c="";if(n=e.prototype.isPrototypeOf(o.container)?o.container:e(o.container),!n.find(".wrapper-more").length){n.wrapInner('<div class="wrapper-more"></div>'),a=n.find(".wrapper-more");var l=e('<a href="#" class="link-more">').text("Ver más"),d=e('<a href="#" class="link-less">').text("Ver menos");if(l.appendTo(n),d.appendTo(n),s=a.html(),a.text().length>o.maxlen&&(c=a.text().slice(0,o.maxlen)+"...",a.text(c)),l.click(function(e){e.stopPropagation(),e.preventDefault(),a.html(s),l.hide(),d.show()}),d.click(function(e){e.stopPropagation(),e.preventDefault(),a.text(c),l.show(),d.hide()}),a.text().length<o.maxlen)return l.hide(),void d.hide();l.show(),d.hide()}},getCsrf:function(){var e={};return e={getCookie:function(e){var t=null;if(i.cookie&&""!=i.cookie)for(var r=i.cookie.split(";"),o=0;o<r.length;o++){var n=jQuery.trim(r[o]);if(n.substring(0,e.length+1)==e+"="){t=decodeURIComponent(n.substring(e.length+1));break}}return t},sameOrigin:function(e){var t=i.location.host,r=i.location.protocol,o="//"+t,n=r+o;return e==n||e.slice(0,n.length+1)==n+"/"||e==o||e.slice(0,o.length+1)==o+"/"||!/^(\/\/|http:|https:).*/.test(e)},safeMethod:function(e){return/^(GET|HEAD|OPTIONS|TRACE)$/.test(e)}}},checkSession:function(t){t=t===r||t;var i=e('meta[name="login-tp"]').attr("content");return 1===parseInt(i)||(t===!0&&this.redirect(),!1)},getState:function(e){switch(e){case"progress":return 1;case"review":return 2;case"cancelled":return 3;case"live":return 4;case"correction":return 5;case"confirm":return 6;case"confirmed":return 7;case"active":return 8;case"inactive":return 9;case"feedback":return 10;case"complete":return 11;case"qualified":return 12;case"removed":return 13;case"pending":return 14;case"evaluated":return 15;case"closed":return 16;default:return"Not state identified"}},getOrientation:function(e){switch(e){case"internal":return 1;case"external":return 2;default:return"Not orientation identified"}},dv:function(){return{avatar:"http://static.tuproyecto.com/images/svg/no-user-image.svg"}},renderSocialBtns:function(){t.twttr&&t.twttr.widgets&&t.twttr.widgets.load(),t.FB&&t.FB.XFBML&&t.FB.XFBML.parse(),t.IN&&"function"==typeof t.IN.parse&&t.IN.parse()},maxLen:function(e,t,i){if("String"!=={}.toString.call(e).slice(8,-1))return!1;t||(t=e.length),i||(i="...");var r=e.slice(0,t);return e.length!=r.length&&(r+="..."),r},codInDoc:function(e){var i=_.findIndex(t._tp.inDocs,function(i,r,o){var n=_.findKey(t._tp.getTypeAttached,function(t,i,r){return t==e});return n==i});return i},formatTime:function(e){var t=parseInt(e),i=Math.floor(t/3600),r=Math.floor((t-3600*i)/60)+60*i,o=t-3600*i-60*r;return o<10&&(o="0"+o),r+":"+o},getCookie:function(e){var t=null;if(i.cookie&&""!=i.cookie)for(var r=i.cookie.split(";"),o=0;o<r.length;o++){var n=jQuery.trim(r[o]);if(n.substring(0,e.length+1)==e+"="){t=decodeURIComponent(n.substring(e.length+1));break}}return t},parseCookies:function(e){e||(e=i.cookie);var t={};return e&&e.split(";").forEach(function(e){var i=e.split("=");t[i.shift().trim()]=decodeURI(i.join("="))}),t},dataTableES:function(){return{sProcessing:'<div class="overlay"><i class="fa fa-refresh fa-spin"></i></div>',sLengthMenu:"Mostrar _MENU_ registros",sZeroRecords:"No se encontraron resultados",sEmptyTable:"Ningún dato disponible en esta tabla",sInfo:"Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",sInfoEmpty:"Mostrando registros del 0 al 0 de un total de 0 registros",sInfoFiltered:"(filtrado de un total de _MAX_ registros)",sInfoPostFix:"",sSearch:"Buscar:",sUrl:"",sInfoThousands:",",sLoadingRecords:"Cargando...",oPaginate:{sFirst:"Primero",sLast:"Último",sNext:"Siguiente",sPrevious:"Anterior"},oAria:{sSortAscending:": Activar para ordenar la columna de manera ascendente",sSortDescending:": Activar para ordenar la columna de manera descendente"}}},alertDialog:function(t){t||(t={});var i={title:!1,text:""},r=e.extend({},i,t);new PNotify({title:r.title,text:r.text,icon:"glyphicon glyphicon-info-sign",hide:!1,type:"info",confirm:{confirm:!0,buttons:[{text:"Ok",addClass:"btn-default",click:function(e){e.remove()}},null]},buttons:{closer:!1,sticker:!1},history:{history:!1},addclass:"stack-modal",styling:"bootstrap3",stack:{dir1:"down",dir2:"right",modal:!1,overlay_close:!0}})},confirmDialog:function(t){t||(t={});var i={title:!1,text:"",onConfirm:function(){},onCancel:function(){}},r=e.extend({},i,t);new PNotify({title:r.title,text:r.text,icon:"glyphicon glyphicon-question-sign",hide:!1,type:"info",confirm:{confirm:!0},buttons:{closer:!1,sticker:!1},history:{history:!1},addclass:"stack-modal",styling:"bootstrap3",stack:{dir1:"down",dir2:"right",modal:!1,overlay_close:!0}}).get().on("pnotify.confirm",function(e){r.onConfirm.call(null,e,!0)}).on("pnotify.cancel",function(e){r.onCancel.call(null,e,!1)})},promptDialog:function(t){t||(t={});var i={title:!1,text:"",prompt_default:"",onConfirm:function(){},onCancel:function(){}},r=e.extend({},i,t);new PNotify({title:r.title,text:r.text,icon:"glyphicon glyphicon-question-sign",hide:!1,type:"info",confirm:{prompt:!0,prompt_default:r.prompt_default},buttons:{closer:!1,sticker:!1},history:{history:!1},addclass:"stack-modal",styling:"bootstrap3",stack:{dir1:"down",dir2:"right",modal:!1,overlay_close:!0}}).get().on("pnotify.confirm",function(e,t,i){r.onConfirm.call(null,t,i)}).on("pnotify.cancel",function(e,t){r.onCancel.call(null,t)})}};return o}),function(){var e=function(){var e={absolute:!1,rootUrl:"http://localhost",routes:[{host:null,methods:["POST"],uri:"auth/login",name:"auth.login",action:"AppHttpControllersAuthAuthController@postLogin"},{host:null,methods:["GET","HEAD"],uri:"auth/logout",name:"auth.logout",action:"AppHttpControllersAuthAuthController@getLogout"},{host:null,methods:["GET","HEAD"],uri:"auth/login",name:"login",action:"AppHttpControllersAuthAuthController@getLogin"},{host:null,methods:["GET","HEAD"],uri:"/",name:"dashboard",action:"AppHttpControllersAuthAuthController@dashboard"},{host:null,methods:["GET","HEAD"],uri:"valid",name:"usuario.valid.email",action:"AppHttpControllersUsuarioController@verifyEmail"},{host:null,methods:["GET","HEAD"],uri:"menu",name:"menu.index",action:"AppHttpControllersMenuController@index"},{host:null,methods:["DELETE"],uri:"menu/{menu}",name:"menu.destroy",action:"AppHttpControllersMenuController@destroy"},{host:null,methods:["GET","HEAD"],uri:"usuario/exportar/excel",name:"usuario.exportar.excel",action:"AppHttpControllersUsuarioController@excel"},{host:null,methods:["GET","HEAD"],uri:"usuario/rol",name:"usuario.rol.index",action:"AppHttpControllersRolUsuarioController@index"},{host:null,methods:["POST"],uri:"usuario/rol",name:"usuario.rol.store",action:"AppHttpControllersRolUsuarioController@store"},{host:null,methods:["DELETE"],uri:"usuario/rol/{rol}",name:"usuario.rol.destroy",action:"AppHttpControllersRolUsuarioController@destroy"},{host:null,methods:["GET","HEAD"],uri:"usuario",name:"usuario.index",action:"AppHttpControllersUsuarioController@index"},{host:null,methods:["GET","HEAD"],uri:"usuario/{usuario}",name:"usuario.show",action:"AppHttpControllersUsuarioController@show"},{host:null,methods:["GET","HEAD"],uri:"rol",name:"rol.index",action:"AppHttpControllersRolController@index"},{host:null,methods:["GET","HEAD"],uri:"rol/create",name:"rol.create",action:"AppHttpControllersRolController@create"},{host:null,methods:["POST"],uri:"rol",name:"rol.store",action:"AppHttpControllersRolController@store"},{host:null,methods:["GET","HEAD"],uri:"rol/{rol}",name:"rol.show",action:"AppHttpControllersRolController@show"},{host:null,methods:["GET","HEAD"],uri:"rol/{rol}/edit",name:"rol.edit",action:"AppHttpControllersRolController@edit"},{host:null,methods:["PUT"],uri:"rol/{rol}",name:"rol.update",action:"AppHttpControllersRolController@update"},{host:null,methods:["PATCH"],uri:"rol/{rol}",name:null,action:"AppHttpControllersRolController@update"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/fase/documentador/exportar/{register}",name:"documentador.exportar",action:"AppHttpControllersDocumentadorController@exportar"},{host:null,methods:["POST"],uri:"convocatoria/fase/orden",name:"convocatoria.fase.orden",action:"AppHttpControllersFaseController@order"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/fase/documentador",name:"convocatoria.fase.documentador.index",action:"AppHttpControllersDocumentadorController@index"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/fase/documentador/{documentador}",name:"convocatoria.fase.documentador.show",action:"AppHttpControllersDocumentadorController@show"},{host:null,methods:["PUT"],uri:"convocatoria/fase/documentador/{documentador}",name:"convocatoria.fase.documentador.update",action:"AppHttpControllersDocumentadorController@update"},{host:null,methods:["PATCH"],uri:"convocatoria/fase/documentador/{documentador}",name:null,action:"AppHttpControllersDocumentadorController@update"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/fase/compromiso",name:"convocatoria.fase.compromiso.index",action:"AppHttpControllersCartaCompromisoController@index"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/fase/compromiso/{compromiso}",name:"convocatoria.fase.compromiso.show",action:"AppHttpControllersCartaCompromisoController@show"},{host:null,methods:["PUT"],uri:"convocatoria/fase/compromiso/{compromiso}",name:"convocatoria.fase.compromiso.update",action:"AppHttpControllersCartaCompromisoController@update"},{host:null,methods:["PATCH"],uri:"convocatoria/fase/compromiso/{compromiso}",name:null,action:"AppHttpControllersCartaCompromisoController@update"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/fase",name:"convocatoria.fase.index",action:"AppHttpControllersFaseController@index"},{host:null,methods:["POST"],uri:"convocatoria/fase",name:"convocatoria.fase.store",action:"AppHttpControllersFaseController@store"},{host:null,methods:["PUT"],uri:"convocatoria/fase/{fase}",name:"convocatoria.fase.update",action:"AppHttpControllersFaseController@update"},{host:null,methods:["PATCH"],uri:"convocatoria/fase/{fase}",name:null,action:"AppHttpControllersFaseController@update"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/usuario",name:"convocatoria.usuario.index",action:"AppHttpControllersFaseUsuarioController@index"},{host:null,methods:["PUT"],uri:"convocatoria/usuario/{usuario}",name:"convocatoria.usuario.update",action:"AppHttpControllersFaseUsuarioController@update"},{host:null,methods:["PATCH"],uri:"convocatoria/usuario/{usuario}",name:null,action:"AppHttpControllersFaseUsuarioController@update"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/reporte",name:"convocatoria.reporte.index",action:"AppHttpControllersConvocatoriaReporteController@index"},{host:null,methods:["POST"],uri:"convocatoria/reporte",name:"convocatoria.reporte.store",action:"AppHttpControllersConvocatoriaReporteController@store"},{host:null,methods:["PUT"],uri:"convocatoria/reporte/{reporte}",name:"convocatoria.reporte.update",action:"AppHttpControllersConvocatoriaReporteController@update"},{host:null,methods:["PATCH"],uri:"convocatoria/reporte/{reporte}",name:null,action:"AppHttpControllersConvocatoriaReporteController@update"},{host:null,methods:["GET","HEAD"],uri:"convocatoria",name:"convocatoria.index",action:"AppHttpControllersConvocatoriaController@index"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/create",name:"convocatoria.create",action:"AppHttpControllersConvocatoriaController@create"},{host:null,methods:["POST"],uri:"convocatoria",name:"convocatoria.store",action:"AppHttpControllersConvocatoriaController@store"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/{convocatoria}",name:"convocatoria.show",action:"AppHttpControllersConvocatoriaController@show"},{host:null,methods:["GET","HEAD"],uri:"convocatoria/{convocatoria}/edit",name:"convocatoria.edit",action:"AppHttpControllersConvocatoriaController@edit"},{host:null,methods:["PUT"],uri:"convocatoria/{convocatoria}",name:"convocatoria.update",action:"AppHttpControllersConvocatoriaController@update"},{host:null,methods:["PATCH"],uri:"convocatoria/{convocatoria}",name:null,action:"AppHttpControllersConvocatoriaController@update"},{host:null,methods:["GET","HEAD"],uri:"evaluacion/asignacion/exportar",name:"evaluacion.asignacion.exportar",action:"AppHttpControllersAsignacionJuradoController@exportar"},{host:null,methods:["GET","HEAD"],uri:"evaluacion/emprendimiento",name:"evaluacion.emprendimiento",action:"AppHttpControllersEvaluacionEmprendimientoController@evaluations"},{host:null,methods:["GET","HEAD"],uri:"evaluacion/asignacion",name:"evaluacion.asignacion.index",action:"AppHttpControllersAsignacionJuradoController@index"},{host:null,methods:["GET","HEAD"],uri:"evaluacion/asignacion/{asignacion}",name:"evaluacion.asignacion.show",action:"AppHttpControllersAsignacionJuradoController@show"},{host:null,methods:["GET","HEAD"],uri:"evaluacion",name:"evaluacion.index",action:"AppHttpControllersEvaluacionEmprendimientoController@index"},{host:null,methods:["GET","HEAD"],uri:"evaluacion/{evaluacion}",name:"evaluacion.show",action:"AppHttpControllersEvaluacionEmprendimientoController@show"},{host:null,methods:["GET","HEAD"],uri:"encuesta",name:"encuesta.index",action:"AppHttpControllersEncuestaController@index"},{host:null,methods:["GET","HEAD"],uri:"encuesta/{encuesta}",name:"encuesta.show",action:"AppHttpControllersEncuestaController@show"},{host:null,methods:["POST"],uri:"curso/tema/contenido/orden",name:"curso.tema.contenido.orden",action:"AppHttpControllersContenidoCursoController@order"},{host:null,methods:["GET","HEAD"],uri:"curso/tema/contenido",name:"curso.tema.contenido.index",action:"AppHttpControllersContenidoCursoController@index"},{host:null,methods:["POST"],uri:"curso/tema/contenido",name:"curso.tema.contenido.store",action:"AppHttpControllersContenidoCursoController@store"},{host:null,methods:["PUT"],uri:"curso/tema/contenido/{contenido}",name:"curso.tema.contenido.update",action:"AppHttpControllersContenidoCursoController@update"},{host:null,methods:["PATCH"],uri:"curso/tema/contenido/{contenido}",name:null,action:"AppHttpControllersContenidoCursoController@update"},{host:null,methods:["GET","HEAD"],uri:"curso/tema",name:"curso.tema.index",action:"AppHttpControllersTemaCursoController@index"},{host:null,methods:["POST"],uri:"curso/tema",name:"curso.tema.store",action:"AppHttpControllersTemaCursoController@store"},{host:null,methods:["PUT"],uri:"curso/tema/{tema}",name:"curso.tema.update",action:"AppHttpControllersTemaCursoController@update"},{host:null,methods:["PATCH"],uri:"curso/tema/{tema}",name:null,action:"AppHttpControllersTemaCursoController@update"},{host:null,methods:["GET","HEAD"],uri:"curso",name:"curso.index",action:"AppHttpControllersCursoController@index"},{host:null,methods:["GET","HEAD"],uri:"curso/create",name:"curso.create",action:"AppHttpControllersCursoController@create"},{host:null,methods:["POST"],uri:"curso",name:"curso.store",action:"AppHttpControllersCursoController@store"},{host:null,methods:["GET","HEAD"],uri:"curso/{curso}",name:"curso.show",action:"AppHttpControllersCursoController@show"},{host:null,methods:["GET","HEAD"],uri:"curso/{curso}/edit",name:"curso.edit",action:"AppHttpControllersCursoController@edit"},{host:null,methods:["PUT"],uri:"curso/{curso}",name:"curso.update",action:"AppHttpControllersCursoController@update"},{host:null,methods:["PATCH"],uri:"curso/{curso}",name:null,action:"AppHttpControllersCursoController@update"},{host:null,methods:["GET","HEAD"],uri:"categoriaproducto",name:"categoriaproducto.index",action:"AppHttpControllersCategoriaProductoController@index"},{host:null,methods:["GET","HEAD"],uri:"resultadoevaluacion",name:"resultadoevaluacion.index",action:"AppHttpControllersResultadoEvaluacionController@index"},{host:null,methods:["GET","HEAD"],uri:"contenido",name:"contenido.index",action:"AppHttpControllersContenidoController@index"},{host:null,methods:["GET","HEAD"],uri:"contenido/create",name:"contenido.create",action:"AppHttpControllersContenidoController@create"},{host:null,methods:["POST"],uri:"contenido",name:"contenido.store",action:"AppHttpControllersContenidoController@store"},{host:null,methods:["GET","HEAD"],uri:"contenido/{contenido}",name:"contenido.show",action:"AppHttpControllersContenidoController@show"},{host:null,methods:["GET","HEAD"],uri:"contenido/{contenido}/edit",name:"contenido.edit",action:"AppHttpControllersContenidoController@edit"},{host:null,methods:["PUT"],uri:"contenido/{contenido}",name:"contenido.update",action:"AppHttpControllersContenidoController@update"},{host:null,methods:["PATCH"],uri:"contenido/{contenido}",name:null,action:"AppHttpControllersContenidoController@update"},{host:null,methods:["POST"],uri:"file/temp",name:"file.temp",action:"AppHttpControllersFileController@temp"},{host:null,methods:["POST"],uri:"file/crop",name:"file.crop",action:"AppHttpControllersFileController@crop"},{host:null,methods:["POST"],uri:"file/upload",name:"file.upload",action:"AppHttpControllersFileController@upload"},{host:null,methods:["GET","HEAD"],uri:"adjunto/documentador",name:"adjunto.documentador.index",action:"AppHttpControllersAdjuntoDocumentadorController@index"},{host:null,methods:["POST"],uri:"adjunto/documentador",name:"adjunto.documentador.store",action:"AppHttpControllersAdjuntoDocumentadorController@store"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/acuerdo/exportar/{acuerdo}",name:"transacciones.acuerdo.exportar",action:"AppHttpControllersAcuerdoCompraController@exportar"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/acuerdo/actividad",name:"marketplace.transacciones.acuerdo.actividad.index",action:"AppHttpControllersActividadAcuerdoController@index"},{host:null,methods:["POST"],uri:"marketplace/transacciones/acuerdo/actividad",name:"marketplace.transacciones.acuerdo.actividad.store",action:"AppHttpControllersActividadAcuerdoController@store"},{host:null,methods:["PUT"],uri:"marketplace/transacciones/acuerdo/actividad/{actividad}",name:"marketplace.transacciones.acuerdo.actividad.update",action:"AppHttpControllersActividadAcuerdoController@update"},{host:null,methods:["PATCH"],uri:"marketplace/transacciones/acuerdo/actividad/{actividad}",name:null,action:"AppHttpControllersActividadAcuerdoController@update"},{host:null,methods:["DELETE"],uri:"marketplace/transacciones/acuerdo/actividad/{actividad}",name:"marketplace.transacciones.acuerdo.actividad.destroy",action:"AppHttpControllersActividadAcuerdoController@destroy"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/acuerdo/entregable",name:"marketplace.transacciones.acuerdo.entregable.index",action:"AppHttpControllersEntregableAcuerdoController@index"},{host:null,methods:["POST"],uri:"marketplace/transacciones/acuerdo/entregable",name:"marketplace.transacciones.acuerdo.entregable.store",action:"AppHttpControllersEntregableAcuerdoController@store"},{host:null,methods:["PUT"],uri:"marketplace/transacciones/acuerdo/entregable/{entregable}",name:"marketplace.transacciones.acuerdo.entregable.update",action:"AppHttpControllersEntregableAcuerdoController@update"},{host:null,methods:["PATCH"],uri:"marketplace/transacciones/acuerdo/entregable/{entregable}",name:null,action:"AppHttpControllersEntregableAcuerdoController@update"},{host:null,methods:["DELETE"],uri:"marketplace/transacciones/acuerdo/entregable/{entregable}",name:"marketplace.transacciones.acuerdo.entregable.destroy",action:"AppHttpControllersEntregableAcuerdoController@destroy"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/acuerdo/usuario",name:"marketplace.transacciones.acuerdo.usuario.index",action:"AppHttpControllersUsuarioAcuerdoController@index"},{host:null,methods:["POST"],uri:"marketplace/transacciones/acuerdo/usuario",name:"marketplace.transacciones.acuerdo.usuario.store",action:"AppHttpControllersUsuarioAcuerdoController@store"},{host:null,methods:["PUT"],uri:"marketplace/transacciones/acuerdo/usuario/{usuario}",name:"marketplace.transacciones.acuerdo.usuario.update",action:"AppHttpControllersUsuarioAcuerdoController@update"},{host:null,methods:["PATCH"],uri:"marketplace/transacciones/acuerdo/usuario/{usuario}",name:null,action:"AppHttpControllersUsuarioAcuerdoController@update"
},{host:null,methods:["DELETE"],uri:"marketplace/transacciones/acuerdo/usuario/{usuario}",name:"marketplace.transacciones.acuerdo.usuario.destroy",action:"AppHttpControllersUsuarioAcuerdoController@destroy"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/acuerdo/empresario",name:"marketplace.transacciones.acuerdo.empresario.index",action:"AppHttpControllersUsuarioEmpresarioController@index"},{host:null,methods:["POST"],uri:"marketplace/transacciones/acuerdo/empresario",name:"marketplace.transacciones.acuerdo.empresario.store",action:"AppHttpControllersUsuarioEmpresarioController@store"},{host:null,methods:["PUT"],uri:"marketplace/transacciones/acuerdo/empresario/{empresario}",name:"marketplace.transacciones.acuerdo.empresario.update",action:"AppHttpControllersUsuarioEmpresarioController@update"},{host:null,methods:["PATCH"],uri:"marketplace/transacciones/acuerdo/empresario/{empresario}",name:null,action:"AppHttpControllersUsuarioEmpresarioController@update"},{host:null,methods:["DELETE"],uri:"marketplace/transacciones/acuerdo/empresario/{empresario}",name:"marketplace.transacciones.acuerdo.empresario.destroy",action:"AppHttpControllersUsuarioEmpresarioController@destroy"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/discusion",name:"marketplace.transacciones.discusion.index",action:"AppHttpControllersDiscusionAcuerdoController@index"},{host:null,methods:["POST"],uri:"marketplace/transacciones/discusion",name:"marketplace.transacciones.discusion.store",action:"AppHttpControllersDiscusionAcuerdoController@store"},{host:null,methods:["DELETE"],uri:"marketplace/transacciones/discusion/{discusion}",name:"marketplace.transacciones.discusion.destroy",action:"AppHttpControllersDiscusionAcuerdoController@destroy"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/acuerdo",name:"marketplace.transacciones.acuerdo.index",action:"AppHttpControllersAcuerdoCompraController@index"},{host:null,methods:["POST"],uri:"marketplace/transacciones/acuerdo",name:"marketplace.transacciones.acuerdo.store",action:"AppHttpControllersAcuerdoCompraController@store"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/acuerdo/{acuerdo}",name:"marketplace.transacciones.acuerdo.show",action:"AppHttpControllersAcuerdoCompraController@show"},{host:null,methods:["PUT"],uri:"marketplace/transacciones/acuerdo/{acuerdo}",name:"marketplace.transacciones.acuerdo.update",action:"AppHttpControllersAcuerdoCompraController@update"},{host:null,methods:["PATCH"],uri:"marketplace/transacciones/acuerdo/{acuerdo}",name:null,action:"AppHttpControllersAcuerdoCompraController@update"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/evaluacion",name:"marketplace.transacciones.evaluacion.index",action:"AppHttpControllersEvaluacionCompraController@index"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/evaluacion/{evaluacion}",name:"marketplace.transacciones.evaluacion.show",action:"AppHttpControllersEvaluacionCompraController@show"},{host:null,methods:["PUT"],uri:"marketplace/transacciones/evaluacion/{evaluacion}",name:"marketplace.transacciones.evaluacion.update",action:"AppHttpControllersEvaluacionCompraController@update"},{host:null,methods:["PATCH"],uri:"marketplace/transacciones/evaluacion/{evaluacion}",name:null,action:"AppHttpControllersEvaluacionCompraController@update"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones/exportar",name:"marketplace.transacciones.exportar",action:"AppHttpControllersCompraController@exportar"},{host:null,methods:["GET","HEAD"],uri:"marketplace/transacciones",name:"marketplace.transacciones.index",action:"AppHttpControllersCompraController@index"},{host:null,methods:["GET","HEAD"],uri:"marketplace/compra",name:"marketplace.compra.index",action:"AppHttpControllersCompraController@index"},{host:null,methods:["POST"],uri:"marketplace/compra",name:"marketplace.compra.store",action:"AppHttpControllersCompraController@store"},{host:null,methods:["GET","HEAD"],uri:"marketplace/compra/{compra}",name:"marketplace.compra.show",action:"AppHttpControllersCompraController@show"},{host:null,methods:["GET","HEAD"],uri:"marketplace/exportar",name:"marketplace.exportar",action:"AppHttpControllersProductoController@exportar"},{host:null,methods:["GET","HEAD"],uri:"marketplace/vouchers",name:"marketplace.vouchers.index",action:"AppHttpControllersDetalleVoucherController@index"},{host:null,methods:["GET","HEAD"],uri:"marketplace/vouchers/{vouchers}",name:"marketplace.vouchers.show",action:"AppHttpControllersDetalleVoucherController@show"},{host:null,methods:["GET","HEAD"],uri:"marketplace/asignaciones",name:"marketplace.asignaciones.index",action:"AppHttpControllersAsignacionMarketplaceController@index"},{host:null,methods:["POST"],uri:"marketplace/asignaciones",name:"marketplace.asignaciones.store",action:"AppHttpControllersAsignacionMarketplaceController@store"},{host:null,methods:["GET","HEAD"],uri:"marketplace/asignaciones/{asignaciones}",name:"marketplace.asignaciones.show",action:"AppHttpControllersAsignacionMarketplaceController@show"},{host:null,methods:["DELETE"],uri:"marketplace/asignaciones/{asignaciones}",name:"marketplace.asignaciones.destroy",action:"AppHttpControllersAsignacionMarketplaceController@destroy"},{host:null,methods:["GET","HEAD"],uri:"marketplace",name:"marketplace.index",action:"AppHttpControllersProductoController@index"},{host:null,methods:["GET","HEAD"],uri:"marketplace/{marketplace}",name:"marketplace.show",action:"AppHttpControllersProductoController@show"},{host:null,methods:["PUT"],uri:"marketplace/{marketplace}",name:"marketplace.update",action:"AppHttpControllersProductoController@update"},{host:null,methods:["PATCH"],uri:"marketplace/{marketplace}",name:null,action:"AppHttpControllersProductoController@update"},{host:null,methods:["GET","HEAD"],uri:"asignacion",name:"asignacion.index",action:"AppHttpControllersAsignacionController@index"},{host:null,methods:["POST"],uri:"asignacion",name:"asignacion.store",action:"AppHttpControllersAsignacionController@store"},{host:null,methods:["PUT"],uri:"asignacion/{asignacion}",name:"asignacion.update",action:"AppHttpControllersAsignacionController@update"},{host:null,methods:["PATCH"],uri:"asignacion/{asignacion}",name:null,action:"AppHttpControllersAsignacionController@update"},{host:null,methods:["DELETE"],uri:"asignacion/{asignacion}",name:"asignacion.destroy",action:"AppHttpControllersAsignacionController@destroy"},{host:null,methods:["GET","HEAD"],uri:"discusion/comentario",name:"discusion.comentario.index",action:"AppHttpControllersComentarioDiscusionController@index"},{host:null,methods:["POST"],uri:"discusion/comentario",name:"discusion.comentario.store",action:"AppHttpControllersComentarioDiscusionController@store"},{host:null,methods:["DELETE"],uri:"discusion/comentario/{comentario}",name:"discusion.comentario.destroy",action:"AppHttpControllersComentarioDiscusionController@destroy"},{host:null,methods:["GET","HEAD"],uri:"voucher",name:"voucher.index",action:"AppHttpControllersVoucherController@index"},{host:null,methods:["POST"],uri:"voucher",name:"voucher.store",action:"AppHttpControllersVoucherController@store"},{host:null,methods:["GET","HEAD"],uri:"reportes/monitoreo12",name:"reportes.monitoreo12.index",action:"AppHttpControllersReportesMonitoreo12Controller@index"},{host:null,methods:["POST"],uri:"reportes/monitoreo12",name:"reportes.monitoreo12.store",action:"AppHttpControllersReportesMonitoreo12Controller@store"},{host:null,methods:["GET","HEAD"],uri:"reportes/monitoreo",name:"reportes.monitoreo.index",action:"AppHttpControllersReportesMonitoreoController@index"},{host:null,methods:["POST"],uri:"reportes/monitoreo",name:"reportes.monitoreo.store",action:"AppHttpControllersReportesMonitoreoController@store"},{host:null,methods:["GET","HEAD"],uri:"reportes/seguimiento",name:"reportes.seguimiento.index",action:"AppHttpControllersReportesSeguimientoConvocatoriaController@index"},{host:null,methods:["POST"],uri:"reportes/seguimiento",name:"reportes.seguimiento.store",action:"AppHttpControllersReportesSeguimientoConvocatoriaController@store"},{host:null,methods:["GET","HEAD"],uri:"reportes/votos",name:"reportes.votos.index",action:"AppHttpControllersReportesVotoController@index"},{host:null,methods:["POST"],uri:"reportes/votos",name:"reportes.votos.store",action:"AppHttpControllersReportesVotoController@store"},{host:null,methods:["GET","HEAD"],uri:"ciudades",name:"ciudades.index",action:"AppHttpControllersCiudadController@index"},{host:null,methods:["GET","HEAD"],uri:"privacidad",name:"privacidad.index",action:"AppHttpControllersPrivacidadContenidoController@index"}],prefix:"",route:function(e,t,i){if(i=i||this.getByName(e))return this.toRoute(i,t)},url:function(e,t){t=t||[];var i=e+"/"+t.join("/");return this.getCorrectUrl(i)},toRoute:function(e,t){var i=this.replaceNamedParameters(e.uri,t),r=this.getRouteQueryString(t);return this.absolute&&this.isOtherHost(e)?"//"+e.host+"/"+i+r:this.getCorrectUrl(i+r)},isOtherHost:function(e){return e.host&&e.host!=window.location.hostname},replaceNamedParameters:function(e,t){return e=e.replace(/\{(.*?)\??\}/g,function(e,i){if(t.hasOwnProperty(i)){var r=t[i];return delete t[i],r}return e}),e=e.replace(/\/\{.*?\?\}/g,"")},getRouteQueryString:function(e){var t=[];for(var i in e)e.hasOwnProperty(i)&&t.push(i+"="+e[i]);return t.length<1?"":"?"+t.join("&")},getByName:function(e){for(var t in this.routes)if(this.routes.hasOwnProperty(t)&&this.routes[t].name===e)return this.routes[t]},getByAction:function(e){for(var t in this.routes)if(this.routes.hasOwnProperty(t)&&this.routes[t].action===e)return this.routes[t]},getCorrectUrl:function(e){var t=this.prefix+"/"+e.replace(/^\/?/,"");return this.absolute?this.rootUrl.replace("//?$/","")+t:t}},t=function(e){if(!e)return"";var t=[];for(var i in e)e.hasOwnProperty(i)&&t.push(i+'="'+e[i]+'"');return t.join(" ")},i=function(e,i,r){return i=i||e,r=t(r),'<a href="'+e+'" '+r+">"+i+"</a>"};return{action:function(t,i){return i=i||{},e.route(t,i,e.getByAction(t))},route:function(t,i){return i=i||{},e.route(t,i)},url:function(t,i){return i=i||{},e.url(t,i)},link_to:function(e,t,r){return e=this.url(e),i(e,t,r)},link_to_route:function(e,t,r,o){var n=this.route(e,r);return i(n,t,o)},link_to_action:function(e,t,r,o){var n=this.action(e,r);return i(n,t,o)}}}.call(this);"function"==typeof define&&define.amd?define(function(){return e}):"object"==typeof module&&module.exports?module.exports=e:window.Route=e}.call(this),function(){var e=function(){return{getState:{progress:1,review:2,cancelled:3,live:4,correction:5,confirm:6,confirmed:7,active:8,inactive:9,feedback:10,complete:11,qualified:12,removed:13,pending:14,evaluated:15,closed:16},typeEvent:{mentoring:1,call:2,meeting:3},thumbs:{avatar:function(){return"http://static.tuproyecto.com/images/svg/no-user-image.svg"},global:function(){return"http://static.tuproyecto.com/images/svg/no-image.svg"}},product:{"class":{product:1,reward:2}},getClassEntrepreneurship:{idea:1,entrepreneurship:2,group:3,company:4,grouptwo:5},getTypeCourseContent:{attachment:1,article:2,evaluation:3,homework:4},getTypeAttachment:{pdf:1,youtube:2,flash:3,vimeo:4,html:5},typePart:{seller:1,purchaser:2},typeUser:{person:1,entity:2},typeProgram:{internal:1,external:2},courseOrientation:{internal:1,external:2},typePrivacy:{"private":1,"public":2,hidden:3},orientationProgram:{entity:1,user:2},getOrientationSpace:{user:1,project:2},inDocs:["pdf","doc","docx","xls","xlsx","ppt","pptx","csv","zip","jpg","jpeg","png"],inVideos:["swf","flash","youtube","vimeo","html","mp4","webm","ogg","3gp","flv"],typeQuestionSurvey:{open:1,single:2,multiple:3,upload:4,matriz:5},classQuestionSurvey:{visible:1,hidden:2},typeQuestionField:{singleText:1,longText:2,number_format:3,full_year:4,cities:5,pass_confirm:6,agree_terms:7,email:8,url:9,url_simple:10,image:11,image_multiple:12,attachment:13,date:14,select:15,ciiu:16,education_level:17,economic_sector:18,currency:19,single_check:20,multiple_check:21,phone:22,percentage:23,integer:24,identification:25},getInstitution:{terpel:37,ecopetrol:53},typeNotify:{general:1,friendship:2},getTypePayment:{voucher:2},currencyMasks:{cop:"currency-mask-cop",usd:"currency-mask-usd"},typeItemMentoring:{mentor:1,entrepreneurship:2},getPhases:{general:1,one_challenge:134,two_challenge:137,three_challenge:138,four_challenge:139,"challenge_1.2":150},getProgram:{invitation_entrepreneurs:113,club_best:115,award_innova:121,participants_only:122},getStateAgreement:{correction:5,confirm:6,confirmed:7,active:8,removed:13},getIconTypeAttachment:{1:"fa fa-file-archive-o",2:"fa fa-youtube-play",4:"fa fa-vimeo-square"},getIconTypeCourseContent:{1:"fa fa-file-text-o",2:"fa fa-newspaper-o",3:"fa fa-file-word-o",4:"fa fa-files-o"}}}.call(this);"function"==typeof define&&define.amd?define(function(){return e}):"object"==typeof module&&module.exports?module.exports=e:window._tp=e}.call(this),app||(app={}),function(e,t,i){app.AgreementModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.index"))},idAttribute:"codigo_acuerdo_compra",defaults:{},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.ArticleModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("contenido.index"))},idAttribute:"codigo_contenido",defaults:{nombre_contenido:"",imagen_contenido:"",texto_contenido:"",resumen_contenido:"",url_contenido:"",imagen_contenido:"",fuente_contenido:"",landing_contenido:"",privacidad_contenido:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.AssignmentModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("asignacion.index"))},idAttribute:"codigo_asignacion_jurado",defaults:{codigo_registro_fase_usuario:0,codigo_convocatoria:0,nombre_usuario:"",fecha_asignacion_jurado:"",nombre_estado:"",correo_electronico:"",fecha_evaluacion_jurado:"",lugar_evaluacion_jurado:""},initialize:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.AttachmentModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("adjunto.index"))},idAttribute:"codigo_adjunto",defaults:{},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.CategoryProductModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("categoriaproducto.index"))},idAttribute:"codigo_categoria_prod_insti",defaults:{codigo_categoria_producto:0,nombre_categoria_producto:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.CommitmentModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("convocatoria.fase.compromiso.index"))},idAttribute:"codigo_registro_fase_usuario",defaults:{codigo_carta_compormiso_compra:0,codigo_usuario:0,codigo_estado:0,fecha_carta_compormiso_compra:"",nombre_empresa:"",nombre_representante_legal:"",apellidos_representante_legal:"",identificacion_rep_legal:0,ciudad_expedicion_id_rep_legal:"",ciudad_empresa:"",nit_empresa:0,tipo_usuario:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.CourseModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("curso.index"))},idAttribute:"codigo_curso",defaults:{nombre_curso:"",descripcion_curso:"",fecha_apertura_curso:"",fecha_cierre_curso:"",codigo_categoria_curso:"",imagen_curso:"",codigo_orientacion_curso:"",codigo_privacidad_contenido:"",tipo_curso:"",url_curso:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.CourseContentModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("curso.tema.contenido.index"))},idAttribute:"codigo_contenido_curso",defaults:{titulo_contenido_curso:"",direccion_adjunto:"",tipo_contenido_curso:"",codigo_tipo_adjunto:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.CourseThemeModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("curso.tema.index"))},idAttribute:"codigo_tema_curso",defaults:{codigo_estado:"",nombre_tema_curso:"",objetivo_tema_curso:"",url_tema_curso:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.DiscussionCommentModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("discusion.comentario.index"))},idAttribute:"codigo_comentario",defaults:{codigo_discucion:0,texto_comentario:"",imagen_usuario:"",nickname_usuario:"",contador_like:0,fecha_comentario:"",hora_comentario:"",srcparams:"",nombre_usuario:"",owner:!1,id_comentario:0,url_profile:""},initialize:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.DiscussionSaleAgreementModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("marketplace.transacciones.discusion.index"))},idAttribute:"codigo_discucion",defaults:{id_discucion:0,codigo_estado:0,codigo_usuario:0,texto_discucion:"",contador_comentarios_discucion:0,contador_like:0,nickname_usuario:"",imagen_usuario:"",nombre_usuario:"",fecha_discusion:"",srcparams:"",url_profile:"",origin:"",url_discusion:""}})}(this,this.document),app||(app={}),function(e,t,i){app.DocumenterModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("convocatoria.fase.documentador.index"))},idAttribute:"codigo_registro_fase_usuario",defaults:{},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.EvaluationModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("evaluacion.index"))},idAttribute:"codigo_evaluacion_emprendimiento",defaults:{nombre_evaluacion_emprendimiento:"",descripcion_evaluacion_emprendimiento:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.EvaluationAssignmentModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("evaluacion.asignacion.index"))},idAttribute:"codigo_registro_fase_usuario",defaults:{},initialize:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.EvaluationPurchaseModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("marketplace.transacciones.evaluacion.index"))},idAttribute:"codigo_evaluacion_compra",defaults:{codigo_compra:"",cometario_evaluacion_compra:"",itemsevaluacion:[],answers:[],entregables:[]},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.MarketplaceAssignmentModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("marketplace.asignaciones.index"))},idAttribute:"codigo_asignacion_mp",defaults:{codigo_registro_fase_usuario:0,fecha_asignacion_mp:"",nombre_usuario:"",correo_electronico:"",codigo_estado:null,nombre_estado:0,codigo_registro_fase_usuario:0},initialize:function(e,t){},validate:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.MarketplaceVoucherModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("marketplace.vouchers.index"))},idAttribute:"codigo_detalle_voucher",defaults:{nombre_usuario:"",correo_electronico:"",nombre_entidad:"",valor_detalle_voucher:0,saldo_detalle_voucher:0},initialize:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.MenuModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("menu.index"))},idAttribute:"codigo_menu_institucion",defaults:{codigo_menu:0,nombre_item_menu:"",tipo_enlace_menu_institucion:"",menu_padre:"",icono_menu_item:"",ruta_menu_institucion:"",descripcion_menu_item:"",tipo_menu_institucion:0},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.ParticipantProgramModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("convocatoria.usuario.index"))},idAttribute:"codigo_registro_fase_usuario",defaults:{nombre_usuario:"",imagen_usuario:"",correo_electronico:"",nombre_entidad:"",codigo_orientacion_convocatoria:0,visualizacion_usuario:!1,codigo_convocatoria:0,codigo_registro_fase_usuario:0,total_evaluation:0,codigo_usuario:0,approved:!1,codigo_estado:0},initialize:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.PhaseModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("convocatoria.fase.index"))},idAttribute:"codigo_fase",defaults:{nombre_fase:"",codigo_evaluacion_emprendimiento:"",codigo_privacidad_contenido:"",descripcion_fase:"",fase_cancelacion:"",fase_entidad_editable:"",fase_registro:"",fecha_fin_fase:"",fecha_inicio_fase:"",rango_inferior_evaluacion:"",rango_superior_evaluacion:"",resumen_fase:"",url_fase:"",asignacion_especialidad:"",numero_maximo_evaluadores:"",edicion_formulario_registro:"",fecha_edicion_formulario_registro:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.ProductModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("marketplace.index"))},idAttribute:"codigo_producto",defaults:{nombre_producto:"",nombre_estado:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.ProgramModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("convocatoria.index"))},idAttribute:"codigo_convocatoria",defaults:{url_convocatoria:"",nombre_convocatoria:"",imagen_convocatoria:"",banner_convocatoria:"",contador_inscritos:0,descripcion_convocatoria:"",resumen_convocatoria:"",tipo_convocatoria:"",url_externa_convocatoria:"",terminos_convocatoria:"",politicas_convocatoria:"",codigo_orientacion_convocatoria:0,fecha_cierre_registro:"",fecha_cierre_convocatoria:"",texto_boton:"",permanente_convocatoria:"",visualizacion_usuario:"",evaluacion_convocatoria:"",fases:[],documentos:[],registered:!1,registered_entity:!1,opened:!1,codigo_estado:0,contador_like:0,srcparams:"",userentitys:[],type_user:0,url_encuesta:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.PurchaseModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("marketplace.compra.index"))},idAttribute:"codigo_compra",defaults:{},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.ReportProgramModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("convocatoria.reporte.index"))},idAttribute:"codigo_usuario",defaults:{visualizacion_usuario:""},initialize:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.ReportSurveyModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("encuesta.reporte.index"))},idAttribute:"codigo_usuario",defaults:{},initialize:function(e,t){}})}(this,this.document),app||(app={}),function(e,t,i){app.ResultEvaluationModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("resultadoevaluacion.index"))},idAttribute:"codigo_resultado_evaluacion",defaults:{comentario_resultado_evaluacion:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.RoleModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("rol.index"))},idAttribute:"id",defaults:{title:"",description:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.RoleUserModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("usuario.rol.index"))},idAttribute:"id",defaults:{title:"",description:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.SurveyModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("encuesta.index"))},idAttribute:"codigo_encuesta",defaults:{url_encuesta:"",nombre_encuesta:"",fecha_encuesta:"",reference_encuesta:"",redirect_to:"",preguntas:[],agrupaciones:[],label_finalizar:"",color_fondo_encuesta:"",color_encuesta:"",imagen_encuesta:"",codigo_usuario:0,cancelar_encuesta:!1,preguardado_encuesta:!1},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.UserModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("usuario.index"))},idAttribute:"codigo_usuario",defaults:{nombre_usuario:"",codigo_ciudad:"",codigo_ciudad:""},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.VoucherModel=Backbone.Model.extend({urlRoot:function(){return e.Misc.urlFull(Route.route("voucher.index"))},idAttribute:"codigo_voucher",defaults:{access_key:!1},initialize:function(e,t){},validate:function(e){}})}(this,this.document),app||(app={}),function(e,t,i){app.ArticleList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("contenido.index"))},model:app.ArticleModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.AssignmentList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("asignacion.index"))},model:app.AssignmentModel,initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.AttachmentList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("adjunto.index"))},model:app.AttachmentModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.CategoryProductsList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("categoriaproducto.index"))},model:app.CategoryProductModel,initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.CourseContentList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("curso.tema.contenido.index"))},model:app.CourseContentModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.CourseList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("curso.index"))},model:app.CourseModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.CourseThemeList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("curso.tema.index"))},model:app.CourseThemeModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.DiscussionCommentsList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("discusion.comentario.index"))},model:app.DiscussionCommentModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},comparator:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.DiscussionSaleAgreementList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("marketplace.transacciones.discusion.index"))},model:app.DiscussionSaleAgreementModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.EvaluationAssignmentList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("evaluacion.asignacion.index"))},model:app.EvaluationAssignmentModel,state:{firstPage:0,pageSize:20},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},comparator:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.EvaluationList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("evaluacion.index"))},model:app.EvaluationModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.MarketplaceAssignmentList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("marketplace.asignaciones.index"))},model:app.MarketplaceAssignmentModel,initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.MenuList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("menu.index"))},model:app.MenuModel,initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.ParticipantProgramList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("convocatoria.usuario.index"))},model:app.ParticipantProgramModel,state:{firstPage:0,pageSize:20},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},comparator:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.ProductList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("marketplace.index"))},model:app.ProductModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.ProgramPhasesList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("convocatoria.fase.index"));
},model:app.PhaseModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.ProgramList=Backbone.PageableCollection.extend({mode:"server",url:function(){return e.Misc.urlFull(Route.route("convocatoria.index"))},model:app.ProgramModel,state:{firstPage:0,pageSize:15},queryParams:{totalPages:null,totalRecords:null,pageSize:"limit",currentPage:null,offset:function(){return this.state.currentPage*this.state.pageSize}},initialize:function(){},parseState:function(e,t,i,r){return{totalRecords:e.total_entries}},parseRecords:function(e){return e.items}})}(this,this.document),app||(app={}),function(e,t,i){app.PurchasesList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("marketplace.compra.index"))},model:app.PurchaseModel,initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.ResultEvaluationList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("resultadoevaluacion.index"))},model:app.ResultEvaluationModel,initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i){app.RolesUserList=Backbone.Collection.extend({url:function(){return e.Misc.urlFull(Route.route("usuario.rol.index"))},model:app.RoleUserModel,initialize:function(){}})}(this,this.document),app||(app={}),function(e,t,i,r){app.ConfirmWindow=Backbone.View.extend({el:"#modal-base-confirm-tp",parameters:{template:_.template(e("#project-confirm-remove-tpl").html()||""),titleConfirm:"",onConfirm:null,callBack:null,dataFilter:{}},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500}},render:function(){this.setElement(this.el);var e={};return this.modal instanceof Backbone.Model&&_.extend(e,this.modal.toJSON(),this.parameters.dataFilter),this.stopListening(),this.undelegateEvents(),this.$el.off("click"),this.delegateEvents({"click .confirm-action":"onConfirm"}),this.$el.find(".content-modal").html(this.model instanceof Backbone.Model&&"function"==typeof this.parameters.template?this.parameters.template(this.model.toJSON()):"function"==typeof this.parameters.template?this.parameters.template({}):this.parameters.template),this.$el.find(".inner-title-modal").html(this.parameters.titleConfirm),this.$el.modal("show"),this},onConfirm:function(i){i.preventDefault();var o=this;this.$el.modal("hide"),"function"==typeof this.parameters.onConfirm?this.parameters.onConfirm.call(this,this.parameters.dataFilter):this.model.destroy({processData:!0,wait:!0,data:_.extend({_token:e('meta[name="csrf-token"]').attr("content")},this.parameters.dataFilter),success:function(i,n){n||(n={});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};_.extend(o.configAlert,l),n.success?"function"==typeof o.parameters.callBack&&o.parameters.callBack.call(o,!0,n,o.parameters.dataFilter):(t.Misc.showAlertBox(o.configAlert),"function"==typeof o.parameters.callBack&&o.parameters.callBack.call(o,!1,n,o.parameters.dataFilter))}})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CourseContentWindow=Backbone.View.extend({el:"#modal-form",events:{"submit #form-modal-all":"onSubmit","click .cancel-action":"onModalDestroy","change .data-option":"onChangeTypeCourseContent","change .type-attachment":"onChangeTypeAttachment"},parameters:{template:_.template(e("#form-modal-tpl").html()||""),dataFilter:{},data:{}},initialize:function(e){_.bindAll(this,"render","onReadyFile","onCompleteLoadFile"),e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters));var t=this;this.render=_.wrap(this.render,function(e){return t.trigger("beforeRender"),e(),t.trigger("afterRender"),t}),this.$formModal=this.$("#form-modal-all"),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500}},render:function(){this.setElement(this.el);var e={};return this.model instanceof Backbone.Model&&_.extend(e,this.model),this.$el.find(".content-modal").html(this.parameters.template(this.model.toJSON())),_.isUndefined(this.model.id)||(this.optionTypeCourseContent(this.model.get("tipo_contenido_curso")),this.optionTypeAttachment(this.model.get("codigo_tipo_adjunto"))),this.$el.modal("show"),this},ready:function(){"function"==typeof t.initComponent.autosizeTrigger&&t.initComponent.autosizeTrigger()},optionTypeCourseContent:function(r){var o=this.$el.find("#course-content-type");if(r==t._tp.getTypeCourseContent.attachment){var n=_.template(e("#attachment-type-tpl").html()||"");o.html(n(this.model.toJSON()))}if(r==t._tp.getTypeCourseContent.article){var a=_.template(e("#article-tpl").html()||"");o.html(a(this.model.toJSON())),ReactDOM.render(React.createElement(ProjectEditor,{content:this.model,formCreate:this.$formModal,value:this.model.get("descripcion_contenido_curso"),nameField:"descripcion_contenido_curso",column:"col-md-12",previewHide:!0,textHeight:350},null),i.getElementById("course-content-project-editor"))}if(r==t._tp.getTypeCourseContent.evaluation){var s=_.template(e("#evaluation-tpl").html()||"");o.html(s(this.model.toJSON()))}if(r==t._tp.getTypeCourseContent.homework){_.template(e("#homework-tpl").html()||"");o.html(templateAttachmentFile(this.model.toJSON()))}_.isUndefined(this.model.id)||(this.$el.find("#tipo_contenido_curso").attr("disabled",!0),this.optionTypeAttachment(this.model.get("codigo_tipo_adjunto")),this.$el.find("input[name=descripcion_contenido_curso]").val(this.model.get("descripcion_contenido_curso")))},onChangeTypeCourseContent:function(t){t.preventDefault();var i=e(t.target).find("option:selected").val();this.optionTypeCourseContent(i)},optionTypeAttachment:function(i){var r=this.$el.find("#attachment-type");if(i==t._tp.getTypeAttachment.youtube||i==t._tp.getTypeAttachment.vimeo){var o=_.template(e("#attachment-type-video-tpl").html()||"");r.html(o(this.model.toJSON()))}if(i==t._tp.getTypeAttachment.pdf){var n=_.template(e("#attachment-type-file-tpl").html()||"");r.html(n(this.model.toJSON())),this.$uploaderFile=this.$("#attachment-course-themes"),this.renderUploaderFile()}},onChangeTypeAttachment:function(t){t.preventDefault();var i=e(t.target).find("option:selected").val();this.optionTypeAttachment(i)},renderUploaderFile:function(){var i=this;this.$uploaderFile.fineUploader({debug:!1,template:"qq-attachments-template",request:{inputName:"file",endpoint:t.Misc.urlFull(Route.route("file.upload")),customHeaders:{"X-CSRF-TOKEN":e('meta[name="csrf-token"]').attr("content"),"X-XSRF-TOKEN":t.Misc.getCsrf().getCookie("XSRF-TOKEN")},params:{_token:e('meta[name="csrf-token"]').attr("content")}},thumbnails:{placeholders:{waitingPath:t.Misc.urlFull("img/waiting-generic.png"),notAvailablePath:t.Misc.urlFull("img/not_available-generic.png")}},autoUpload:!0,multiple:!1,validation:{allowedExtensions:t._tp.inDocs,itemLimit:0,stopOnFirstInvalidFile:!1,sizeLimit:8388608},callbacks:{onSubmitted:i.onReadyFile,onComplete:this.onCompleteLoadFile,onStatusChange:function(e,r,o){o==qq.status.UPLOAD_SUCCESSFUL&&t.setTimeout(function(){i.$uploaderFile.fineUploader("getItemByFileId",e)},500)}},dragAndDrop:{extraDropzones:[]},text:{fileInputTitle:"Carga un archivo",failUpload:"La carga falló",paused:"Pausado",waitingForResponse:"Procesando..."},showMessage:function(e){return t.Misc.alertDialog({text:e})},showConfirm:function(e){var i=new qq.Promise;return t.Misc.confirmDialog({text:e,onConfirm:function(e,t){return i.success(t)},onCancel:function(){return i.failure()}}),i},showPrompt:function(e,i){var r=new qq.Promise;return t.Misc.promptDialog({text:e,prompt_default:i,onConfirm:function(e,t){return r.success(t)},onCancel:function(){return r.failure("")}}),r}})},onReadyFile:function(e,t){this.ready()},onCompleteLoadFile:function(e,t,i){this.$('[name="direccion_adjunto"]').val(i.file_path)},itemWasLoaded:function(e,t){e.find(".preview-link").attr("href",t.direccion_adjunto)},onSubmit:function(i){i.preventDefault();var o=this,n=t.Misc.formToJson(this.$formModal);_.extend(n,this.parameters.data),this.model.save(n,{wait:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1}),o.$el.modal().off(),o.$el.modal("hide");var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};confCrop=e.extend({},o.configAlert,l),n.success!==r&&(n.success?t.Misc.showAlertBox(confCrop):t.Misc.showAlertBox(confCrop))}})},onModalDestroy:function(e){this.$el.modal().off()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.FilterData=Backbone.View.extend({className:"block-filters-choice",events:{"change select.change-choice":"onChoice","change .check-filter":"onChecked","keydown .keyup-search":"onSearchName","click .clean-filters":"onCleanFilters","click .btn-search":"onSearchName"},parameters:{nameForm:"",dataFilter:{},callBackFilter:null},searching:!1,oldXhr:!1,initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.$formFilter=this.$(this.parameters.nameForm),this.events["submit "+this.parameters.nameForm]="onSubmitFilter",this.undelegateEvents(),this.delegateEvents(this.events),this.listenTo(this.collection,"reset",this.render),this.listenTo(this.collection,"request",this.requestServer),this.listenTo(this.collection,"sync",this.responseServer),this.render(),this.fillFields()},render:function(){return this},fillFields:function(){_.each(this.parameters.dataFilter,function(e,t){this.$formFilter.find('[name="'+t+'"]').val(e)}.bind(this))},requestServer:function(e,t,i){this.oldXhr&&this.oldXhr.abort(),delete this.oldXhr,this.oldXhr=t},responseServer:function(e,t,i){this.$(this.parameters.nameForm).find(":submit").removeClass("disabled")},onSubmitFilter:function(t){t.preventDefault();var i=e(t.target);this.filter(i)},onChoice:function(t){var i=e(t.currentTarget).closest("form");this.filter(i)},onChecked:function(t){var i=e(t.currentTarget).closest("form"),r=e(t.target),o={};o[r.attr("name")]=r.prop("checked"),this.filter(i,o)},onSearchName:function(t){var i=e(t.currentTarget).closest("form");this.searchTimeout(i)},onCleanFilters:function(t){t.preventDefault();var i=e(t.currentTarget).closest("form");this.resetFields(i),this.filter(i,"reset")},filter:function(e,i){i||(i={});var o=this,n=t.Misc.formToJson(e);if(_.isObject(i)?_.each(i,function(e,t){0==e&&(n[t]="")}):"reset"==i.toLowerCase()&&(this.parameters.dataFilter={}),_.extend(this.parameters.dataFilter,n),{}.hasOwnProperty.call(this.parameters.dataFilter,"_token")&&delete this.parameters.dataFilter._token,_.each(o.parameters.dataFilter,function(e,t){""!=e&&null!==e&&e!==r||delete o.parameters.dataFilter[t]}),e.find(":submit").addClass("disabled"),"function"==typeof this.parameters.callBackFilter)this.parameters.callBackFilter.call(null,this.parameters.dataFilter);else{if(Backbone.PageableCollection!==r&&this.collection instanceof Backbone.PageableCollection)return void this.collection.getFirstPage({reset:!0,data:this.parameters.dataFilter});this.collection.fetch(this.parameters.dataFilter,{reset:!0,wait:!0})}},searchTimeout:function(e,i){t.clearTimeout(this.searching),delete this.searching,this.searching=t.setTimeout(function(){this.filter(e,i)}.bind(this),500)},resetFields:function(t){e(":input",t).not(":button, :submit, :reset, :hidden, :checkbox, :radio, .select-dropdown").val("");t[0].reset(),e(t).find("select").trigger("change.select2").prop("selectedIndex",0)}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.GlobalView=Backbone.View.extend({el:"body",events:{"click #menu_toggle":"clickSidebar"},initialize:function(){},clickSidebar:function(e){e.preventDefault();var t=new Date;t.setFullYear(t.getFullYear()+1),i.cookie="menu_toggle="+(this.$el.hasClass("nav-md")?"nav-md":"nav-sm")+"; path=/; expires="+t.toUTCString()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.Paginator=Backbone.View.extend({tagName:"ul",className:"pagination",template:_.template(e("#pagination-tpl").html()||""),maxLen:8,events:{"click .arrow.start-page a":"onStartPage","click .arrow.end-page a":"onEndPage","click .arrow.prev-page a":"onPrevPage","click .arrow.next-page a":"onNextPage","click li:not(.arrow) a":"onGetPage"},parameters:{nameForm:"",data:{}},initialize:function(i){_.bindAll(this,"onReasignLen"),i!==r&&_.isObject(i.parameters)&&(this.parameters=e.extend({},this.parameters,i.parameters)),!this.collection instanceof Backbone.PageableCollection||(this.$formFilter=this.parameters.nameForm,this.listenTo(this.collection,"reset",this.render),this.listenTo(this.collection,"sync",this.responseServer),this.onReasignLen(),e(t).off("resize load",this.onReasignLen),e(t).on("resize load",this.onReasignLen))},render:function(){var e=this.buildItems(),t={items:e};return this.$el.html(this.template(t)),this.$el.find("li.arrow").removeClass("unavailable").addClass("waves-effect").find("a").removeClass("disabled"),this.collection.state.firstPage==this.collection.state.currentPage&&this.$el.find("li.arrow.prev-page, li.arrow.start-page").addClass("unavailable disabled").removeClass("waves-effect").find("a").addClass("disabled"),this.collection.state.lastPage==this.collection.state.currentPage&&this.$el.find("li.arrow.next-page, li.arrow.end-page").addClass("unavailable disabled").removeClass("waves-effect").find("a").addClass("disabled"),this},calSplit:function(e){var t=[],i=this.collection.state.totalPages,r=Math.floor(this.maxLen/2),o=0;return maxLen1_2End=i-r,t[0]=r,o=this.collection.state.currentPage-r>0?this.collection.state.currentPage-r:0,this.collection.state.currentPage>=r&&(t[0]=this.collection.state.currentPage+1),t[1]=maxLen1_2End,{startPag:o,splitAt:t}},buildItems:function(){var e=new Array,t=0,i=[0,0],r=!0;confPagination=this.calSplit(),t=confPagination.startPag,i=confPagination.splitAt;for(var o=t,n=this.collection.state.totalPages;o<n;o++)o>i[0]&&o<=i[1]?r&&(e.push({indx:"",title:"...",classes:"unavailable"}),r=!1):e.push({indx:o,title:o+1,classes:this.collection.state.currentPage==o?"current active":""});return e},responseServer:function(e,t,i){},onReasignLen:function(i){e(t).width()<=480?this.maxLen=4:e(t).width()<=640?this.maxLen=6:this.maxLen=8,this.render()},onStartPage:function(e){e.preventDefault(),e.stopPropagation(),this.dataFilter=t.Misc.formToJson(this.$formFilter),this.dataFilter!==r?this.parameters.dataFilter=this.dataFilter:this.parameters.dataFilter=this.parameters.data,this.collection.getFirstPage({reset:!0,data:this.parameters.dataFilter})},onEndPage:function(e){e.preventDefault(),e.stopPropagation(),this.dataFilter=t.Misc.formToJson(this.$formFilter),this.dataFilter!==r?this.parameters.dataFilter=this.dataFilter:this.parameters.dataFilter=this.parameters.data,this.collection.getLastPage({reset:!0,data:this.parameters.dataFilter})},onPrevPage:function(i){i.preventDefault(),i.stopPropagation();e(i.currentTarget);this.dataFilter=t.Misc.formToJson(this.$formFilter),this.dataFilter!==r?this.parameters.dataFilter=this.dataFilter:this.parameters.dataFilter=this.parameters.data,this.collection.state.currentPage>this.collection.state.firstPage&&this.collection.getPreviousPage({reset:!0,data:this.parameters.dataFilter})},onNextPage:function(i){i.preventDefault(),i.stopPropagation();e(i.currentTarget);this.dataFilter=t.Misc.formToJson(this.$formFilter),this.dataFilter!==r?this.parameters.dataFilter=this.dataFilter:this.parameters.dataFilter=this.parameters.data,this.collection.state.currentPage<this.collection.state.lastPage&&this.collection.getNextPage({reset:!0,data:this.parameters.dataFilter})},onGetPage:function(i){i.preventDefault(),i.stopPropagation();var o=e(i.currentTarget).attr("href").replace(/^#/,"");this.dataFilter=t.Misc.formToJson(this.$formFilter),this.dataFilter!==r?this.parameters.dataFilter=this.dataFilter:this.parameters.dataFilter=this.parameters.data,this.collection.getPage(parseInt(o),{reset:!0,data:this.parameters.dataFilter})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramPhasesWindow=Backbone.View.extend({el:"#modal-form",events:{"submit #form-modal-all":"onSubmit","click .cancel-action":"onModalDestroy","ifChanged #edicion_formulario_registro":"onFormEdition"},parameters:{template:_.template(e("#form-modal-tpl").html()||""),dataFilter:{},data:{}},initialize:function(e){_.bindAll(this,"render"),e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.$formModal=this.$("#form-modal-all"),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500}},render:function(){var e={};return this.model instanceof Backbone.Model&&_.extend(e,this.model.toJSON()),this.$el.find(".modal-title").html("Agregar fase"),this.$el.find(".content-modal").html(this.parameters.template(e)),this.$el.modal("show").removeAttr("tabindex"),this.ready(),ReactDOM.render(React.createElement(ProjectEditor,{content:this.model,formCreate:this.$formModal,value:this.model.get("descripcion_fase"),nameField:"descripcion_fase",column:"col-md-12",previewHide:!0},null),i.getElementById("description-fase-editor")),_.isUndefined(this.model.id)||(this.$el.find("input[name=descripcion_fase]").val(this.model.get("descripcion_fase")),this.model.get("edicion_formulario_registro")&&this.optionFormEditionDate(this.model.get("fecha_edicion_formulario_registro"))),this},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),"function"==typeof t.initComponent.icheckTrigger&&t.initComponent.icheckTrigger()},onFormEdition:function(t){e(t.target).is(":checked")?this.optionFormEditionDate():e("#form-edition-date").remove()},optionFormEditionDate:function(t){var i=_.template(e("#item-registry-form-edition-date-tpl").html()||""),r=this.$el.find("#registry-form-edition-date");r.html(i),this.ready(),t&&e("#form-edition-date").find("#fecha_edicion_formulario_registro").val(t)},onSubmit:function(i){i.preventDefault();var o=this,n=t.Misc.formToJson(this.$formModal);n.codigo_convocatoria=this.model.get("codigo_convocatoria"),_.extend(n,this.parameters.data),this.model.save(n,{wait:!0,patch:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1}),o.$el.modal().off(),o.$el.modal("hide");var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};confCrop=e.extend({},o.configAlert,l),n.success!==r&&(n.success?t.Misc.showAlertBox(confCrop):t.Misc.showAlertBox(confCrop))}})},onModalDestroy:function(e){this.$el.modal().off()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.WysiwygView=Backbone.View.extend({template:_.template(e("#bootstrap-wysiwyg-tpl").html()||""),events:{},initialize:function(t){t!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.render()},render:function(){var e={};return this.$el.html(this.template(e)),this},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$el)}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ArticleCreateEditView=Backbone.View.extend({el:"#articles-content",events:{"submit #form-article":"addArticle"},parameters:{codigo_contenido:null},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$wrapperImgToCrop=this.$("#wrap-article-uploader-tocrop"),this.$formCreate=this.$("#form-article"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready(),this.setImgUploaderCrop()},ready:function(){this.$(":input").inputmask()},referenceViews:function(){},renderMainImage:function(e,t,i){this.ready()},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(i,o,n){t.Misc.removeSpinner({wrap:this.$el,direct:!1});var a=o.success?"success":"alert",s=o.success?o.message!==r?o.message:"...":o.errors;if(_.isObject(o.errors)){var c="<ul>";e.each(o.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};_.extend(this.configAlert,l),o.success!==r&&(o.success?(t.Misc.showAlertBox(this.configAlert),app.AppRouter.navigate(Route.route("contenido.edit",{contenido:this.model.get("codigo_contenido")}))):t.Misc.showAlertBox(this.configAlert))},addArticle:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);this.model.save(i,{wait:!0})},setImgUploaderCrop:function(){var o=this;this.$wrapperImgToCrop.imageUploaderCrop({formCrop:this.$("#form-article"),imgCrop:this.$("#img-article-tocrop"),previewImg:this.$("#article-preview-tocrop"),uploaderImg:this.$("#uploader-article-image"),templateImgUploader:"qq-img-uploader-crop-template",btnToCrop:this.$("#btn-to-crop"),configImg:{maxWidthImg:3120,maxHeightImg:2080,minWidthImg:780,minHeightImg:520},uploadding:{inputName:"file",endpoint:i.url+Route.route("file.temp"),customHeaders:{"X-CSRF-TOKEN":e('meta[name="csrf-token"]').attr("content"),"X-XSRF-TOKEN":t.Misc.getCsrf().getCookie("XSRF-TOKEN")},params:{_token:e('meta[name="csrf-token"]').attr("content")}},cropping:{endpoint:i.url+Route.route("file.crop"),params:{}},extraDropzones:[this.$("#image-crop-article")],callbacks:{onLoadImg:function(e,i,r){t.Misc.setSpinner(e)},onCompleteLoad:function(e,i,r,o){e.find(".qq-uploader").css({border:"none"}),t.Misc.removeSpinner({wrap:e,direct:!1}),o.success&&t.Misc.showAlertBox({text:"La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!",type:"info"})},onCropping:function(e){t.Misc.setSpinner(this.$element.find(".iuc__content-image-to-crop"))},onCropComplete:function(i,n,a){var s={},c=n.success?"success":"alert",l=n.success?n.message!==r?n.message:"":n.errors;if(_.isObject(n.errors)){var d="<ul>";e.each(n.errors,function(e,t){d+="<li>"+t[0]+"</li>"}),d+="</ul>",l=d}var u={wrapper:this.$element.find(".iuc__content-image-to-crop"),text:l,type:c};s=e.extend({},o.configAlert,u),n.success!==r&&(n.success?(o.model.set("imagen_contenido",n.file_path),o.$('[name="imagen_contenido"]').val(n.file_path),t.Misc.showAlertBox(s)):t.Misc.showAlertBox(s)),t.Misc.removeSpinner({wrap:this.$element.find(".iuc__content-image-to-crop"),direct:!1})},onCropError:function(i,r,n){var a={},s={wrapper:this.$element.find(".iuc__content-image-to-crop"),text:"La imagen no puede ser ajustada.",type:"alert",close:!0};a=e.extend({},o.configAlert,s),t.Misc.removeSpinner({wrap:this.$element.find(".iuc__content-image-to-crop"),direct:!1}),t.Misc.showAlertBox(a)}},showMessage:function(e){return t.Misc.alertDialog({text:e})},showConfirm:function(e){var i=new qq.Promise;return t.Misc.confirmDialog({text:e,onConfirm:function(e,t){return i.success(t)},onCancel:function(){return i.failure()}}),i},showPrompt:function(e,i){var r=new qq.Promise;return t.Misc.promptDialog({text:e,prompt_default:i,onConfirm:function(e,t){return r.success(t)},onCancel:function(){return r.failure("")}}),r}})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ArticleDetailView=Backbone.View.extend({el:"#articles-content",events:{"submit #form-article":"addArticle"},parameters:{codigo_contenido:null},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){this.$(":input").inputmask()},referenceViews:function(){},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},addArticle:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);i.codigo_contenido=this.model.get("codigo_contenido"),this.model.save(i,{patch:!0,wait:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ArticleItemView=Backbone.View.extend({tagName:"li",template:_.template(e("#content-list-tpl").html()||""),templateConfirm:_.template(e("#confirm-content-confirm-tpl").html()||""),events:{"click .danger":"onModalConfirm","click .success":"onModalConfirm"},parameters:{dataFilter:{}},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this},addOne:function(e){var t=new app.ArticleListView({model:e,parameters:{dataFilter:this.parameters.dataFilter}});this.$postsWrap.append(t.render().el)},addAll:function(){this.$postsWrap.html(""),this.collection.forEach(this.addOne,this)},onModalConfirm:function(i){i.preventDefault();var o=this,n={change_state:!0};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){this.model.save(n,{wait:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};confCrop=e.extend({},o.configAlert,l),n.success!==r&&(n.success?t.Misc.showAlertBox(confCrop):t.Misc.showAlertBox(confCrop))}})}}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ArticleListView=Backbone.View.extend({el:"#articles-content",templateResultCount:_.template(e("#browse-result-count-tpl").html()||""),events:{},parameters:{dataFilter:{}},initialize:function(t){var i=this;t!==r&&_.isObject(t.parameters)&&(this.parameters=_.extend({},this.parameters,t.parameters)),this.$formFilter=this.$("#form-article-filter"),this.$postsWrap=this.$("#list-content-article"),this.$wrapPagination=this.$(".wrap-pagination"),this.$blockFiltersMenu=this.$("#content-form-article-filter"),this.$wrapPagination.each(function(t,r){var o=new app.Paginator({className:"right pagination tablet-text-right",collection:i.collection,parameters:{nameForm:"#form-filters-marketplace",data:i.parameters.dataFilter}});e(r).html(o.render().el)}.bind(this)),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.render),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.on("getdata",this.getFirstData)},render:function(){var e=this;this.$blockFiltersMenu.each(function(t,i){new app.FilterData({el:i,collection:e.collection,parameters:{nameForm:e.$formFilter,callBackFilter:function(t){app.AppRouter.navigate(Route.route("contenido.index",t),{trigger:!1,replace:!0}),e.getFirstData(t,!0)},dataFilter:_.extend({},e.parameters.dataFilter)}})})},getFirstData:function(e,t){e||(e={}),t||(t=!1),t?this.parameters.dataFilter=e:_.extend(this.parameters.dataFilter,e),this.collection.getFirstPage({reset:!0,data:_.clone(this.parameters.dataFilter)})},ready:function(){"function"==typeof t.initComponent.configEllipsis&&t.initComponent.configEllipsis()},addOne:function(e){var t=new app.ArticleItemView({model:e,parameters:{dataFilter:this.parameters.dataFilter}});this.$postsWrap.append(t.render().el),this.collection.indexOf(e)+1>=this.collection.length&&this.ready()},addAll:function(){this.$postsWrap.html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$postsWrap)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1}),t.Misc.removeSpinner({wrap:this.$postsWrap}),this.resultCount(this.collection.state)},resultCount:function(e){if(this.collection instanceof Backbone.PageableCollection){var t=this.collection.state.currentPage<=this.collection.state.firstPage?1:this.collection.state.currentPage*this.collection.state.pageSize+1,i=(this.collection.state.firstPage?this.collection.state.currentPage:this.collection.state.currentPage+1)*this.collection.state.pageSize;this.$(".wrap-result-count").html(this.templateResultCount({from:t,to:i>this.collection.state.totalRecords?this.collection.state.totalRecords:i,totalRecords:this.collection.state.totalRecords}))}},onOrdering:function(t){var i=e(t.target).find("option:selected").val();this.trigger("getdata",{orderBy:i})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CourseContentItemView=Backbone.View.extend({tagName:"li",className:"dd-item dd3-item",templateCourseContent:_.template(e("#item-attachment-theme-tpl").html()||""),templateConfirm:_.template(e("#course-attachment-delete-tpl").html()||""),events:{"click .edit-course-content":"onEdit","click .active-course-content-theme":"onModalConfirm","click .inactive-course-content-theme":"onModalConfirm"},parameters:{template:"templateCourseContent"},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.$el.data("codigo_contenido_curso",this.model.get("codigo_contenido_curso")),this.$el.data("orden_contenido_curso",this.model.get("orden_contenido_curso")),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return this.$el.html(this[this.parameters.template](e)),this},onEdit:function(e){e.preventDefault(),this.sendCourseContent=new app.CourseContentWindow({model:this.model,parameters:{data:{codigo_contenido_curso:this.model.get("codigo_contenido_curso")}}}),this.sendCourseContent.render()},onModalConfirm:function(i){i.preventDefault(),i.stopPropagation();var o=this,n={change_state:!0};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){this.model.save(n,{wait:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};_.extend(o.configAlert,l),n.success!==r&&(n.success?t.Misc.showAlertBox({text:n.message,type:"success",closeTime:5e3}):t.Misc.showAlertBox({text:n.error,type:"alert",closeTime:5e3}))}})}}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CourseCreateEditView=Backbone.View.extend({
el:"#course-content",templateUrlExternal:_.template(e("#url-external-course-tpl").html()||""),events:{"submit #form-course":"addCourse","change #codigo_orientacion_curso":"onFields"},parameters:{codigo_curso:null},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.model.id&&this.fieldsShow(this.$el.find("#codigo_orientacion_curso").val()),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$wrapperCourseThemes=this.$("#wrapper-render-themes"),this.$wrapperImgToCrop=this.$("#wrap-course-uploader-tocrop"),this.$formCreate=this.$("#form-course"),this.$formAddThemes=this.$("#form-add-themes-course"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready(),this.setImgUploaderCrop()},ready:function(){this.$(":input").inputmask()},referenceViews:function(){this.courseThemeView=new app.CourseThemeView({el:this.$wrapperCourseThemes,model:this.model,collection:this.collection}),this.courseThemeView.render()},onFields:function(t){t.preventDefault(),this.fieldsShow(e(t.target).val())},fieldsShow:function(i){var r=this.$el.find("#url-external-course");i==t._tp.courseOrientation.external&&r.html(this.templateUrlExternal),i==t._tp.courseOrientation.internal&&e("#url-external-section").remove()},renderMainImage:function(e,t,i){this.ready()},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(i,o,n){t.Misc.removeSpinner({wrap:this.$el,direct:!1});var a=o.success?"success":"alert",s=o.success?o.message!==r?o.message:"...":o.errors;if(_.isObject(o.errors)){var c="<ul>";e.each(o.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};if(_.extend(this.configAlert,l),o.success!==r){if(!o.success)return t.Misc.showAlertBox(this.configAlert),!1;t.Misc.showAlertBox(this.configAlert),t.Misc.redirect(app.AppRouter.navigate(Route.route("curso.edit",{curso:this.model.get("codigo_curso")})))}},addCourse:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);this.model.save(i,{wait:!0,patch:!0})},setImgUploaderCrop:function(){var o=this;this.$wrapperImgToCrop.imageUploaderCrop({formCrop:this.$("#form-course"),imgCrop:this.$("#img-course-tocrop"),previewImg:this.$("#course-preview-tocrop"),uploaderImg:this.$("#uploader-course-image"),templateImgUploader:"qq-img-uploader-crop-template",btnToCrop:this.$("#btn-to-crop"),configImg:{maxWidthImg:2604,maxHeightImg:1812,minWidthImg:651,minHeightImg:453},uploadding:{inputName:"file",endpoint:i.url+Route.route("file.temp"),customHeaders:{"X-CSRF-TOKEN":e('meta[name="csrf-token"]').attr("content"),"X-XSRF-TOKEN":t.Misc.getCsrf().getCookie("XSRF-TOKEN")},params:{_token:e('meta[name="csrf-token"]').attr("content")}},cropping:{endpoint:i.url+Route.route("file.crop"),params:{}},extraDropzones:[this.$("#image-crop-course")],callbacks:{onLoadImg:function(e,i,r){t.Misc.setSpinner(e)},onCompleteLoad:function(e,i,r,o){e.find(".qq-uploader").css({border:"none"}),t.Misc.removeSpinner({wrap:e,direct:!1}),o.success&&t.Misc.showAlertBox({text:"La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!",type:"info"})},onCropping:function(e){t.Misc.setSpinner(this.$element.find(".iuc__content-image-to-crop"))},onCropComplete:function(i,n,a){var s={},c=n.success?"success":"alert",l=n.success?n.message!==r?n.message:"":n.errors;if(_.isObject(n.errors)){var d="<ul>";e.each(n.errors,function(e,t){d+="<li>"+t[0]+"</li>"}),d+="</ul>",l=d}var u={wrapper:this.$element.find(".iuc__content-image-to-crop"),text:l,type:c};s=e.extend({},o.configAlert,u),n.success!==r&&(n.success?(o.$('[name="imagen_curso"]').val(n.file_path),t.Misc.showAlertBox(s)):t.Misc.showAlertBox(s)),t.Misc.removeSpinner({wrap:this.$element.find(".iuc__content-image-to-crop"),direct:!1})},onCropError:function(i,r,n){var a={},s={wrapper:this.$element.find(".iuc__content-image-to-crop"),text:"La imagen no puede ser ajustada.",type:"alert",close:!0};a=e.extend({},o.configAlert,s),t.Misc.removeSpinner({wrap:this.$element.find(".iuc__content-image-to-crop"),direct:!1}),t.Misc.showAlertBox(a)}},showMessage:function(e){return t.Misc.alertDialog({text:e})},showConfirm:function(e){var i=new qq.Promise;return t.Misc.confirmDialog({text:e,onConfirm:function(e,t){return i.success(t)},onCancel:function(){return i.failure()}}),i},showPrompt:function(e,i){var r=new qq.Promise;return t.Misc.promptDialog({text:e,prompt_default:i,onConfirm:function(e,t){return r.success(t)},onCancel:function(){return r.failure("")}}),r}})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CourseItemView=Backbone.View.extend({tagName:"li",template:_.template(e("#course-list-tpl").html()||""),templateConfirm:_.template(e("#confirm-course-tpl").html()||""),events:{"click .danger":"onModalConfirm","click .success":"onModalConfirm"},parameters:{dataFilter:{}},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this},onModalConfirm:function(i){i.preventDefault();var o=this,n={change_state:!0};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){this.model.save(n,{wait:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};confCrop=e.extend({},o.configAlert,l),n.success!==r&&(n.success?t.Misc.showAlertBox(confCrop):t.Misc.showAlertBox(confCrop))}})}}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CourseListView=Backbone.View.extend({el:"#course-content",templateResultCount:_.template(e("#browse-result-count-tpl").html()||""),events:{},parameters:{dataFilter:{}},initialize:function(t){var i=this;t!==r&&_.isObject(t.parameters)&&(this.parameters=_.extend({},this.parameters,t.parameters)),this.$formFilter=this.$("#form-course-filter"),this.$postsWrap=this.$("#list-content-article"),this.$wrapPagination=this.$(".wrap-pagination"),this.$blockFiltersMenu=this.$("#content-form-course-filter"),this.$wrapPagination.each(function(t,r){var o=new app.Paginator({className:"right pagination tablet-text-right",collection:i.collection,parameters:{nameForm:"#form-filters-marketplace",data:i.parameters.dataFilter}});e(r).html(o.render().el)}.bind(this)),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"reset",this.render),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.on("getdata",this.getFirstData)},render:function(){var e=this;this.$blockFiltersMenu.each(function(t,i){new app.FilterData({el:i,collection:e.collection,parameters:{nameForm:e.$formFilter,callBackFilter:function(t){app.AppRouter.navigate(Route.route("curso.index",t),{trigger:!1,replace:!0}),e.getFirstData(t,!0)},dataFilter:_.extend({},e.parameters.dataFilter)}})})},getFirstData:function(e,t){e||(e={}),t||(t=!1),t?this.parameters.dataFilter=e:_.extend(this.parameters.dataFilter,e),this.collection.getFirstPage({reset:!0,data:_.clone(this.parameters.dataFilter)})},ready:function(){"function"==typeof t.initComponent.configEllipsis&&t.initComponent.configEllipsis()},addOne:function(e){var t=new app.CourseItemView({model:e,parameters:{dataFilter:this.parameters.dataFilter}});this.$postsWrap.append(t.render().el),this.collection.indexOf(e)+1>=this.collection.length&&this.ready()},addAll:function(){this.$postsWrap.html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$postsWrap)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1}),t.Misc.removeSpinner({wrap:this.$postsWrap}),this.resultCount(this.collection.state)},resultCount:function(e){if(this.collection instanceof Backbone.PageableCollection){var t=this.collection.state.currentPage<=this.collection.state.firstPage?1:this.collection.state.currentPage*this.collection.state.pageSize+1,i=(this.collection.state.firstPage?this.collection.state.currentPage:this.collection.state.currentPage+1)*this.collection.state.pageSize;this.$(".wrap-result-count").html(this.templateResultCount({from:t,to:i>this.collection.state.totalRecords?this.collection.state.totalRecords:i,totalRecords:this.collection.state.totalRecords}))}},onOrdering:function(t){var i=e(t.target).find("option:selected").val();this.trigger("getdata",{orderBy:i})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CourseThemeView=Backbone.View.extend({template:_.template(e("#item-theme-course-tpl").html()||""),events:{"submit #form-add-themes-course":"onAddTheme"},parameters:{dataFilter:{}},initialize:function(i){_.bindAll(this,"beforeRender","render","afterRender"),i.parameters!==r&&_.isObject(i.parameters)&&(this.parameters=e.extend({},this.parameters,i.parameters));var o=this;this.render=_.wrap(this.render,function(e){return o.trigger("beforeRender"),e(),o.trigger("afterRender"),o}),this.configAlert={wrapper:"#main-wrap",closeTime:2e4,speedOpen:500,speedClose:500},this.$wrapperThemes=this.$("#accordion"),this.themesList=new(Backbone.Collection.extend({url:t.Misc.urlFull(Route.route("curso.tema.index")),model:Backbone.Model.extend({idAttribute:"codigo_tema_curso",urlRoot:t.Misc.urlFull(Route.route("curso.tema.index"))})})),this.listenTo(this.collection,"change",this.render),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.themesList,"request",this.loadSpinner),this.listenTo(this.themesList,"add",this.addOneActivity),this.listenTo(this.themesList,"change",this.addOne),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$formAddThemes=this.$("#form-add-themes-course"),this.referenceViews()},ready:function(){"function"==typeof t.initComponent.validateForm&&t.initComponent.validateForm(),"function"==typeof t.initComponent.configEllipsis&&t.initComponent.configEllipsis()},beforeRender:function(){},afterRender:function(){},addOne:function(e){var t=new app.CourseThemeListView({model:e,parameters:_.extend(this.parameters,{template:"templateThemeCourse"})});this.$wrapperThemes.append(t.render().el),this.resetFields(this.$formAddThemes.find('[name="fields_themes_course"]'))},addAll:function(){this.$wrapperThemes.html(""),this.collection.forEach(this.addOne,this)},onAddTheme:function(i){i.preventDefault();var o=this,n=t.Misc.formToJson(this.$formAddThemes),a=_.pick(n,"nombre_tema_curso","objetivo_tema_curso");a.codigo_curso=this.model.get("codigo_curso"),this.themesList.create(a,{success:function(i,n,a){t.Misc.removeSpinner({wrap:this.$el,direct:!1});var s=n.success?"success":"alert",c=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var l="<ul>";e.each(n.errors,function(e,t){l+="<li>"+t[0]+"</li>"}),l+="</ul>",c=l}var d={text:c,type:s};_.extend(o.configAlert,d),n.success!==r&&(n.success?t.Misc.showAlertBox(_.extend({title:"Mensaje"},o.configAlert)):t.Misc.showAlertBox(_.extend({title:"Información"},o.configAlert)))}.bind(this)})},referenceViews:function(){},loadSpinner:function(){t.Misc.setSpinner(this.$wrapperThemes)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1})},resetFields:function(t){e(":input",t).not(":button, :submit, :reset, :hidden, :checkbox, :radio").val("").removeAttr(),this.ready()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CourseThemeListView=Backbone.View.extend({templateThemeCourse:_.template(e("#item-theme-course-tpl").html()||""),templateConfirm:_.template(e("#course-theme-delete-tpl").html()||""),events:{"change .dd":"onGetNestable","click .active-theme":"onModalConfirm","click .inactive-theme":"onModalConfirm","click .attachment-accordion":"onGetAttachment","click .add-attachment-theme":"onModalAttachment"},parameters:{template:"templateThemeCourse"},initialize:function(t){!_.isUndefined(t)&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.courseContentList=new app.CourseContentList,this.courseContentList.comparator="orden_contenido_curso",this.listenTo(this.model,"change",this.render),this.listenTo(this.courseContentList,"add",this.addCourseContent),this.listenTo(this.courseContentList,"reset",this.addCourseContents),this.listenTo(this.courseContentList,"request",this.loadSpinner),this.listenTo(this.courseContentList,"sync",this.responseServer)},render:function(){var e=this.model.toJSON();return this.$el.html(this[this.parameters.template](e)),this.$wrapperContent=this.$("#nestable"),this},ready:function(){"function"==typeof t.initComponent.configNestable&&t.initComponent.configNestable(),"function"==typeof t.initComponent.configEllipsis&&t.initComponent.configEllipsis()},onGetNestable:function(i){var o=this,n=e(i.target).nestable("serialize");_.each(n,function(e,t){e.orden_contenido_curso=t+1}),e.post(t.Misc.urlFull(Route.route("curso.tema.contenido.orden")),{_token:e("meta[name=csrf-token]").attr("content"),data:n}).success(function(e){t.Misc.removeSpinner({wrap:o.$el,direct:!1}),e.success!==r&&(e.success?(t.Misc.showAlertBox({text:e.message,type:"success",closeTime:5e3}),o.courseContentList.set(n,{merge:!0,add:!1,remove:!1})):(t.Misc.showAlertBox({text:e.errors,type:"alert",closeTime:5e3}),o.addCourseContents()))})},addCourseContent:function(e){var t=new app.CourseContentItemView({model:e,parameters:{template:"templateCourseContent"}});this.$wrapperContent.find("ol").append(t.render().el),this.ready()},addCourseContents:function(){this.$wrapperContent.find("ol").html(""),this.courseContentList.forEach(this.addCourseContent,this)},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1})},onModalAttachment:function(e){e.preventDefault(),this.courseContentModel=new app.CourseContentModel,this.listenToOnce(this.courseContentModel,"change:codigo_contenido_curso",function(e){this.courseContentList.add(e)}),this.sendCourseContent=new app.CourseContentWindow({model:this.courseContentModel,parameters:{data:{codigo_tema_curso:this.model.get("codigo_tema_curso")}}}),this.sendCourseContent.render()},onModalConfirm:function(i){i.preventDefault(),i.stopPropagation();var o=this,n={change_state:!0};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){this.model.save(n,{wait:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=(n.success?"success":"alert",n.success?n.message!==r?n.message:"...":n.errors);if(_.isObject(n.errors)){var s="<ul>";e.each(n.errors,function(e,t){s+="<li>"+t[0]+"</li>"}),s+="</ul>",a=s}n.success!==r&&(n.success?t.Misc.showAlertBox({text:n.message,type:"success",closeTime:5e3}):t.Misc.showAlertBox({text:n.error,type:"alert",closeTime:5e3}))}})}}}),this.acceptConfirm.render()},onGetAttachment:function(t){t.preventDefault();var i=e(t.currentTarget).attr("aria-expanded");"false"==i&&this.courseContentList.fetch({data:{themeCourse:this.model.get("codigo_tema_curso")},reset:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.DiscussionView=Backbone.View.extend({el:"#discussion-content",tagName:"article",className:"discussion-post-box",template:_.template(e("#discussion-tpl").html()||""),templateComments:_.template(e("#discussion-item-tpl").html()||""),events:{"submit .form-comment-discussion":"onStoreComment","click .discussion-post-hide":"onHide","click .post-footer-box .show-user-likes":"onShowUserLikes"},parameters:{},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=_.extend({},this.parameters,t.parameters)),this.$wrapperPosts=e("#wrapper-posts-discussion"),this.collectionComments=new app.DiscussionCommentsList,this.discussionParticipantsList=new app.DiscussionParticipantsList,this.likeList=new app.LikeList,this.$modalBase=e("#modal-base-tp");var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500},this.listenTo(this.model,"change:id_discucion",this.render),this.listenTo(this.model,"change:contador_comentarios_discucion",this.incrementComments),this.listenTo(this.model,"destroy",this.remove),this.listenTo(this.model,"sync",this.responseServer),this.listenTo(this.collectionComments,"add",this.countNewComment),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.attributes=this.model.toJSON(),this.$el.html(this.template(this.attributes)),t.Misc.showMore({container:this.$containerMore,maxlen:260}),this.model.changed.id_discucion!==r&&(this.model.idAttribute="codigo_discucion",this.model.set({codigo_discucion:this.model.get("codigo_discucion")},{silent:!0}),this.renderDiscussionComments(),this.referenceViews())},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){_.has(e.fn,"foundation")&&e(i).foundation("abide","reflow"),"function"==typeof t.initComponent.initConfigForm&&t.initComponent.initConfigForm()},referenceViews:function(){if(this.$wrapperParticipants=this.$("#participant-discussion"),this.$formComment=this.$(".form-comment-discussion"),this.$commentsList=this.$(".comments-discussion-list"),this.$dataCountComments=this.$(".data-count-comments"),this.$containerMore=this.$(".container-more"),this.$likeLink=this.$(".post-footer-box .TPlikelink"),this.$countLikes=this.$(".post-footer-box .data-count-likes"),this.$el.find(".discussion-comments-box").slideToggle(100),this.$el.find(".comments-discussion-list").slideToggle(100),this.discussionParticipantsListView=new app.DiscussionParticipantsListView({el:this.$wrapperParticipants,collection:this.discussionParticipantsList,parameters:{discussion:this.model.get("codigo_discucion")}}),this.likeLinkView=new app.LikeView({el:this.$likeLink,collection:this.likeList,attributes:{"data-srcparams":this.model.get("srcparams")}}),this.likeLinkView.$countLikes=this.$countLikes,this.viewComments=new app.DiscussionCommentListView({el:this.$commentsList,collection:this.collectionComments,parameters:{fecha_discusion:this.model.get("fecha_discusion"),unique_view:!0,dataFilter:{codigo_discucion:this.model.get("codigo_discucion")}}}),!this.collectionComments.length)return this.viewComments.render(),void this.viewComments.trigger("getdata")},remove:function(){var e=this;return this.$el.fadeOut("normal",function(){e.$el.remove()}),url=i.url+this.attributes.origin.url_origen,t.Misc.redirect(url)},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},onHide:function(t){t.preventDefault();var i=new app.ConfirmWindow({model:this.model,parameters:{template:_.template(e("#discussion-confirm-hide-tpl").html()||""),titleConfirm:"Eliminar Entrada"}});i.render()},onShowUserLikes:function(e){e.preventDefault(),this.viewUserLikes=new t.app.UserLikesListView({attributes:{"data-srcparams":this.model.get("srcparams")}}),this.$modalBase.find(".content-modal").html(this.viewUserLikes.render().el),this.$modalBase.find(".content-modal").append(this.viewUserLikes.$wrapViewMore),this.$modalBase.foundation("reveal","open")},countNewComment:function(){var e=parseInt(this.model.get("contador_comentarios_discucion"));e++,this.model.set({contador_comentarios_discucion:e})},incrementComments:function(e,t){this.$dataCountComments.html(t)},onStoreComment:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);i.texto_comentario_discucion=t.Misc.stripTags(i.texto_comentario_discucion,"a"),i.texto_comentario_discucion=i.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi," $&"),i.texto_comentario_discucion=t.Misc.urlWrapLink(i.texto_comentario_discucion),this.collectionComments.trigger("store",i,e.target)},renderDiscussionComments:function(e,t,i){this.$("#discussion-posts-wrap").html(this.templateComments(this.model.toJSON())),this.ready()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.DiscussionCommentItemView=Backbone.View.extend({tagName:"article",className:"user-comment",template:_.template(e("#comment-discussion-tpl").html()||""),events:{},initialize:function(){this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500},this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"destroy",this.remove),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this.$containerMore=this.$(".container-more"),t.Misc.showMore({container:this.$containerMore,maxlen:150}),this},remove:function(){var e=this;this.$el.fadeOut("normal",function(){e.$el.remove()})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(i,r,o){var n=this.$el.parents(".discussion-comments-box").find(".form-comment-discussion"),a=r.success?"":r.errors,s=r.success?"success":"alert";if(_.isObject(r.errors)){var c="<ul>";e.each(r.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",a=c}var l={text:a,type:s};_.extend(this.configAlert,l),t.Misc.removeSpinner({wrap:this.$el,direct:!0,callback:function(e,i,r){return function(){i.success||t.Misc.showAlertBox(e),i.success&&(r[0].reset(),r.find(":submit").removeClass("disabled"))}}(this.configAlert,r,n)})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.DiscussionCommentListView=Backbone.View.extend({className:"comments-discussion-list",templateBtnMore:_.template(e("#btn-view-more-tpl").html()||""),events:{},parameters:{dataFilter:{codigo_discucion:"",unique_view:!1}},initialize:function(t){_.bindAll(this,"showMore"),t!==r&&_.isObject(t.parameters)&&(this.parameters=_.extend({},this.parameters,t.parameters)),this.$wrapViewMore=e(this.templateBtnMore()),this.$spinnerComments=e("<div>").attr("id","spinner-load-comments"),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"store",this.storeOne),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.$wrapViewMore.on("click",".btn-view-more",this.showMore),this.on("getdata",this.getFirstData),this.collection.setSorting("id_comentario","1")},render:function(){this.parameters.unique_view||this.$el.slideToggle("normal"),this.$el.parent().append(this.$wrapViewMore)},addOne:function(e){var t=new app.DiscussionCommentItemView({model:e});e.isNew()||e.changed.id_comentario!==r?this.$el.prepend(t.render().el):this.$el.append(t.render().el)},addAll:function(){this.$el.html(""),this.collection.forEach(this.addOne,this)},storeOne:function(t,i){this.collection.create(t,{patch:!0,wait:!0}),e(i).find(":submit").addClass("disabled")},loadSpinner:function(e,i,r){this.$elmSpinner=this.$wrapViewMore,e instanceof Backbone.Collection?this.$spinnerComments.appendTo(this.$elmSpinner):this.$spinnerComments.prependTo(this.$elmSpinner),t.Misc.setSpinner(this.$elmSpinner)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$elmSpinner,direct:!1,callback:function(e){return function(){e.remove()}}(this.$spinnerComments)}),this.collection.state.currentPage>=this.collection.state.lastPage?this.$wrapViewMore.hide():this.$wrapViewMore.show()},getFirstData:function(e){e||(e={}),_.extend(this.parameters.dataFilter,e),this.$wrapViewMore.hide(),this.collection.getFirstPage({reset:!0,data:this.parameters.dataFilter})},showMore:function(e){e.preventDefault(),this.collection.hasNextPage()&&this.collection.getNextPage({wait:!0,data:this.parameters.dataFilter})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.DiscussionItemView=Backbone.View.extend({tagName:"article",className:"discussion-post-box",template:_.template(e("#discussion-item-tpl").html()||""),events:{"submit .form-comment-discussion":"onStoreComment","click .show-comment-field":"onShowField"},parameters:{},initialize:function(t){t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=_.extend({},this.parameters,t.parameters)),this.$wrapperPosts=e("#wrapper-posts-discussion"),this.collectionComments=new app.DiscussionCommentsList,this.$modalBase=e("#modal-base-tp"),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500},this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"change:contador_comentarios_discucion",this.incrementComments),this.listenTo(this.model,"destroy",this.remove),this.listenTo(this.model,"sync",this.responseServer),this.listenTo(this.collectionComments,"add",this.countNewComment)},render:function(){if(this.model.id===r||this.model.changed.contador_comentarios_discucion!==r)return this;var e=this.model.toJSON();return this.$el.html(this.template(e)),this.$formComment=this.$(".form-comment-discussion"),this.$commentsList=this.$(".comments-discussion-list"),this.$dataCountComments=this.$(".data-count-comments"),this.$containerMore=this.$(".container-more"),t.Misc.showMore({container:this.$containerMore,maxlen:260}),this.viewComments=new t.app.DiscussionCommentListView({el:this.$commentsList,collection:this.collectionComments,parameters:{dataFilter:{codigo_discucion:this.model.get("codigo_discucion")}}}),this},onShowField:function(e){e.preventDefault(),this.showField(),this.$formComment.find(".comment-discussion").focus()},showField:function(){return this.$el.find(".discussion-comments-box").slideToggle(100),this.collectionComments.length?void this.viewComments.render():(this.viewComments.render(),void this.viewComments.trigger("getdata"))},remove:function(){var e=this;this.$el.fadeOut("normal",function(){e.$el.remove()})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(i,r,o){var n=r.success?"":r.errors,a=r.success?"success":"alert";if(_.isObject(r.errors)){var s="<ul>";e.each(r.errors,function(e,t){s+="<li>"+t[0]+"</li>"}),s+="</ul>",n=s}var c={text:n,type:a};_.extend(this.configAlert,c),t.Misc.removeSpinner({wrap:this.$wrapperPosts,direct:!1,callback:function(e,i,r){return function(){r.find("#spinner-load-posts").remove(),i.success||t.Misc.showAlertBox(e),i.success&&r.find("#spinner-load-posts").remove()}}(this.configAlert,r,this.$wrapperPosts)})},onHide:function(t){t.preventDefault();var i=new app.ConfirmWindow({model:this.model,parameters:{template:_.template(e("#discussion-confirm-hide-tpl").html()||""),titleConfirm:"Eliminar Entrada"}});i.render()},countNewComment:function(){var e=parseInt(this.model.get("contador_comentarios_discucion"));e++,this.model.set({contador_comentarios_discucion:e})},incrementComments:function(e,t){this.$dataCountComments.html(t)},onStoreComment:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);i.texto_comentario_discucion=t.Misc.stripTags(i.texto_comentario_discucion,"a"),i.texto_comentario_discucion=i.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi," $&"),i.texto_comentario_discucion=t.Misc.urlWrapLink(i.texto_comentario_discucion),this.collectionComments.trigger("store",i,e.target)}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.DiscussionListView=Backbone.View.extend({el:"#wrapper-posts-discussion",templateBtnMore:_.template(e("#btn-view-more-tpl").html()||""),events:{},parameters:{formDiscussion:"",postsWrap:"#discussion-posts-wrap",dataFilter:{}},initialize:function(t){_.bindAll(this,"showMore"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=_.extend({},this.parameters,t.parameters)),this.$wrapViewMore=e(this.templateBtnMore()),this.$postsWrap=this.$(this.parameters.postsWrap),this.$textDiscussion=this.$("#texto_discucion"),this.$noResults=this.$(".no-results-filter"),this.$spinnerPosts=e("<div>").attr("id","spinner-load-posts"),this.pageOld=this.collection.state.currentPage,this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"store",this.storeOne),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"all",this.render),this.on("getdata",this.getFirstData),this.$wrapViewMore.on("click",".btn-view-more",this.showMore),this.trigger("getdata")},render:function(){this.collection.length&&this.$noResults.css("display","none"),this.$el.append(this.$wrapViewMore),this.$formDiscussion=this.$(this.parameters.formDiscussion);var e={};return e["submit "+this.parameters.formDiscussion]="onStore",this.delegateEvents(e),this},getFirstData:function(e,t){e||(e={}),t||(t=!1),this.$wrapViewMore.hide(),t?this.parameters.dataFilter=e:_.extend(this.parameters.dataFilter,e),this.collection.getFirstPage({reset:!0,data:_.clone(this.parameters.dataFilter)}),this.pageOld=this.collection.state.currentPage},addOne:function(e){var t=new app.DiscussionItemView({model:e,parameters:{}});e.isNew()?this.$postsWrap.prepend(t.render().el):this.$postsWrap.append(t.render().el)},addAll:function(){this.$postsWrap.html(""),this.collection.forEach(this.addOne,this)},storeOne:function(e){this.collection.create(e,{patch:!0,wait:!1})},onStore:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);_.extend(i,this.parameters.dataFilter),i.texto_discucion=t.Misc.stripTags(i.texto_discucion,"a"),i.texto_discucion=i.texto_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi," $&"),i.texto_discucion=t.Misc.urlWrapLink(i.texto_discucion),this.collection.trigger("store",i)},loadSpinner:function(e,i,r){this.$noResults.css("display","none"),this.$elmSpinner=this.$wrapViewMore,e instanceof Backbone.Collection?this.$spinnerPosts.appendTo(this.$elmSpinner):this.$spinnerPosts.prependTo(this.$elmSpinner),t.Misc.setSpinner(this.$elmSpinner)},responseServer:function(e,i,r){e.length||this.$noResults.fadeIn("fast"),t.Misc.removeSpinner({wrap:this.$elmSpinner,direct:!1,callback:function(e,t){return function(){e.find('[name="texto_discucion"]').val(""),t.remove()}}(this.$formDiscussion,this.$spinnerPosts)}),this.collection.state.currentPage>=this.collection.state.lastPage?this.$wrapViewMore.hide():this.$wrapViewMore.show()},showMore:function(e){e.preventDefault(),this.collection.hasNextPage()&&this.collection.getNextPage({wait:!0,data:this.parameters.dataFilter})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.EditingView=Backbone.View.extend({el:"#project-content",events:{"click .edit-field":"onOpenEditForm"},parameters:{viewProfile:null},renderTo:null,initialize:function(e){_.bindAll(this,"beforeRender","render","afterRender"),_.isObject(e.parameters)&&_.extend(this.parameters,e.parameters),this.editForms={
"form-textarea":{nameView:"textareaEditView",nameClassView:"TextareaEditView",renderTo:"#edit-textarea-container .field-editing"},"form-select":{nameView:"selectEditView",nameClassView:"SelectEditView",renderTo:"#edit-select-container .field-editing"},"form-datepicker":{nameView:"datepickerEditView",nameClassView:"TypeFieldEditView",renderTo:"#edit-datepicker-container .field-editing"},"form-number":{nameView:"numberEditView",nameClassView:"TypeFieldEditView",renderTo:"#edit-number-container .field-editing"},"form-text":{nameView:"textEditView",nameClassView:"TypeFieldEditView",renderTo:"#edit-text-container .field-editing"}};var t=this;this.render=_.wrap(this.render,function(e){return t.trigger("beforeRender"),e(),t.trigger("afterRender"),t}),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){return e(this.el).off("click",".edit-field"),this.delegateEvents({"click .edit-field":"onOpenEditForm"}),this},beforeRender:function(){},afterRender:function(){},onOpenEditForm:function(t){t.preventDefault();var i="",r=e(t.currentTarget),o={parameters:{}};r.data("edit-template")&&(i=r.data("edit-template")),this.renderTo=r.data("edit-renderto"),r.data("edit-attr")&&(o.parameters.attrField=r.data("edit-attr")),r.data("edit-type")&&(o.parameters.typeField=r.data("edit-type")),this.swicthEditForm(i,o)},swicthEditForm:function(e,t){e||(e=""),t||(t={});var i=this,r={"form-textarea":function(){i.renderViewToEdit("form-textarea",t)},"form-select":function(){i.renderViewToEdit("form-select",t)},"form-datepicker":function(){t.parameters.typeField||(t.parameters.typeField="datepicker"),i.renderViewToEdit("form-datepicker",t)},"form-number":function(){t.parameters.typeField||(t.parameters.typeField="number"),i.renderViewToEdit("form-number",t)},"default":function(){t.parameters.typeField||(t.parameters.typeField="text"),i.renderViewToEdit("form-text",t)}};r[e]?r[e]():r["default"]()},renderViewToEdit:function(i,o){o||(o={});var n={model:this.model};_.extend(n,o),this.editForms[i]&&(this[this.editForms[i].nameView]instanceof Backbone.View&&(this[this.editForms[i].nameView].stopListening(),this[this.editForms[i].nameView].undelegateEvents()),t.app[this.editForms[i].nameClassView]!==r&&(this[this.editForms[i].nameView]=new t.app[this.editForms[i].nameClassView](n),this.renderTo?(this.$(this.renderTo).html(this[this.editForms[i].nameView].render().el),this.renderTo=null):this.editForms[i].renderTo?this.$(this.editForms[i].renderTo).html(this[this.editForms[i].nameView].render().el):this[this.editForms[i].nameView].render(),"function"==typeof this[this.editForms[i].nameView].renderTagsPost&&this[this.editForms[i].nameView].renderTagsPost(),"function"==typeof this[this.editForms[i].nameView].renderImportTags&&this[this.editForms[i].nameView].renderImportTags(),"function"==typeof t.initComponent.select2Trigger&&_.has(e.fn,"select2")&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),this.$(":input[data-inputmask]").inputmask()))}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.SelectEditView=Backbone.View.extend({tagName:"div",className:"edit-form",template:_.template(e("#edit-form-select-field-tpl").html()||""),events:{"submit #form-edit-select-field":"onEditForm","change .edit-field-text":"onEditForm","keydown .edit-field-text":"revertOnEscape"},parameters:{attrField:""},initialize:function(t){!_.isUndefined(t)&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return e.attrField=this.parameters.attrField,this.$el.html(this.template(e)),this.$editFieldTxt=this.$(".edit-field-text"),this.$formEdit=this.$("#form-edit-select-field"),this},onEditForm:function(e){e.preventDefault();var i,r;if(this.$el.parents(".editable-item").hasClass("editing")){var o=t.Misc.formToJson(this.$formEdit);return o[this.parameters.attrField]==this.model.get(this.parameters.attrField)&&this.$formEdit.parsley().isValid()?(this.close(),void this.$editFieldTxt.blur()):void(this.$formEdit.parsley().isValid()&&this.model.save(o,{patch:!1,wait:!0,success:function(e,o,n){o.success?(r=o.message,i="success"):(r=o.errors.desc_actividad_acuerdo,i="error"),t.Misc.showAlertBox({title:"Información",text:r,type:i,closeTime:5e3})}}))}},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$el)},responseServer:function(e,t,i){t.success&&this.close()},revertOnEscape:function(e){27===e.which&&(this.close(),this.$editFieldTxt.blur())},close:function(){this.$el.parents(".editable-item").removeClass("editing"),this.$editFieldTxt.find('options[value="'+this.model.get(this.parameters.attrField)+'"]').attr("selected",!0)}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.TextareaEditView=Backbone.View.extend({tagName:"div",className:"edit-form",template:_.template(e("#edit-form-textarea-field-tpl").html()||""),events:{"submit #form-edit-textarea-field":"onEditForm","blur .edit-field-text":"onEditForm","keydown .edit-field-text":"revertOnEscape"},parameters:{attrField:""},initialize:function(t){!_.isUndefined(t)&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return e.attrField=this.parameters.attrField,this.$el.html(this.template(e)),this.$editFieldTxt=this.$(".edit-field-text"),this.$formEdit=this.$("#form-edit-textarea-field"),this},onEditForm:function(e){e.preventDefault();var i,r;if(this.$el.parents(".editable-item").hasClass("editing")){var o=t.Misc.formToJson(this.$formEdit);return t.Misc.trim(o[this.parameters.attrField])==t.Misc.trim(this.model.get(this.parameters.attrField))&&this.$formEdit.parsley().isValid()?(this.close(),void this.$editFieldTxt.blur()):void(this.$formEdit.parsley().isValid()&&this.model.save(o,{patch:!1,wait:!0,success:function(e,o,n){o.success?(r=o.message,i="success"):(r=o.errors.desc_actividad_acuerdo,i="error"),t.Misc.showAlertBox({title:"Información",text:r,type:i,closeTime:5e3})}}))}},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$el)},responseServer:function(e,t,i){t.success&&this.close()},revertOnEscape:function(e){27===e.which&&(this.close(),this.$editFieldTxt.blur())},close:function(){this.$el.parents(".editable-item").removeClass("editing"),this.$editFieldTxt.val(this.model.get(this.parameters.attrField)),this.$editFieldTxt.trigger("autoresize")}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.TypeFieldEditView=Backbone.View.extend({tagName:"div",className:"edit-form",template:_.template(e("#edit-form-type-field-tpl").html()||""),events:{"submit .form-edit-type-field":"onEditForm","keydown .edit-field-text":"revertOnEscape"},parameters:{attrField:"",typeField:""},initialize:function(t){this.setElement(this.el),!_.isUndefined(t)&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),"datepicker"==this.parameters.typeField&&(this.events["change .edit-field-text"]="onEditForm",this.events["apply.daterangepicker .edit-field-text"]="onEditForm"),"datepicker"!=this.parameters.typeField&&(this.events["blur .edit-field-text"]="onEditForm"),this.undelegateEvents(),this.delegateEvents(this.events),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return e.attrField=this.parameters.attrField,e.typeField=this.parameters.typeField,this.$el.html(this.template(e)),this.$editFieldTxt=this.$(".edit-field-text"),this.$formEdit=this.$(".form-edit-type-field"),this},onEditForm:function(e){e.preventDefault();var i,r;if(this.$el.parents(".editable-item").hasClass("editing")){var o=t.Misc.formToJson(this.$formEdit);return t.Misc.trim(o[this.parameters.attrField])==t.Misc.trim(this.model.get(this.parameters.attrField))&&this.$formEdit.parsley().isValid()?(this.close(),void this.$editFieldTxt.blur()):void(this.$formEdit.parsley().isValid()&&this.model.save(o,{patch:!1,wait:!0,success:function(e,o,n){o.success?(r=o.message,i="success"):(r=o.errors.desc_actividad_acuerdo,i="error"),t.Misc.showAlertBox({title:"Información",text:r,type:i,closeTime:5e3})}}))}},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$el)},responseServer:function(e,t,i){t.success&&this.close()},revertOnEscape:function(e){27===e.which&&(this.close(),this.$editFieldTxt.blur())},close:function(){this.$el.parents(".editable-item").removeClass("editing"),this.$editFieldTxt.val(this.model.get(this.parameters.attrField)),this.$editFieldTxt.trigger("autoresize")}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.AssignmentDetailView=Backbone.View.extend({el:"#evaluations-content",template:_.template(e("#assigment-detail-tpl").html()||""),events:{"submit #form-assignment-list-jury":"onAddJury","focusout #email":"onValidateEmail"},parameters:{dataFilter:{},tab:"general"},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.emailOld="",this.assignmentList=new app.AssignmentList,this.configAlert={wrapper:"#main-wrap",closeTime:15e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e=this.model.toJSON();e.dataFilter=this.parameters.dataFilter,this.$el.html(this.template(e)),this.$("#error-email").css("display","none"),this.$wrapperJury=this.$("#wrapper-assignment-jury"),this.$formJury=this.$("#form-assignment-list-jury"),this.$fldEmail=this.$("#email"),this.model.changed.codigo_usuario!==r&&(this.model.idAttribute="codigo_usuario",this.model.set({codigo_usuario:this.model.get("codigo_usuario")},{silent:!0})),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),this.$(":input").inputmask()},referenceViews:function(){this.assignmentJuryListView=new app.AssignmentJuryListView({el:this.$wrapperJury,collection:this.assignmentList,parameters:{asignacion_especialidad:this.model.get("asignacion_especialidad"),codigo_registro_fase_usuario:this.model.get("codigo_registro_fase_usuario")}}),this.assignmentJuryListView.render(),this.assignmentList.fetch({data:{register:this.model.get("codigo_registro_fase_usuario")},reset:!0})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},onAddJury:function(i){return i.preventDefault(),!!validator.checkAll(e(i.target))&&void e.when(this.onValidateEmail()).done(function(r){var o=t.Misc.formToJson(i.target);r.success&&this.assignmentList.trigger("store",o,e(i.target))}.bind(this))},onValidateEmail:function(i){var o=this,n=i!==r?e(i.currentTarget):this.$("#email"),a=n.val(),s={email:a};return this.validateEmail(s,function(e,i,r){t.Misc.removeSpinner({wrap:o.$formJury,direct:!0}),e?validator.unmark(n):validator.mark(n,"El email ingresado no existe"),this.emailOld=a})},validateEmail:function(o,n){var a=this,s=!0,c=this.configAlert,l={email:""};if(_.isObject(o)&&_.extend(l,o),t.Misc.isEmail(l.email))return t.Misc.setSpinner(a.$formJury),e.get(i.url+Route.route("usuario.valid.email"),l,function(t){if(t.success!==r){var i=t.success?"success":"alert",o=t.success?t.message!==r?t.message:"":t.errors;if(_.isObject(t.errors)){var a="<ul>";e.each(t.errors,function(e,t){a+="<li>"+t[0]+"</li>"}),a+="</ul>",o=a}var l={text:o,type:i};_.extend(c,l),t.success||(s=!1)}"function"==typeof n&&n.call(null,s,c,t)})},cleanfields:function(){this.$("#email").val(""),this.$("#codigo_usuario").val("")}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.AssignmentJuryItemView=Backbone.View.extend({tagName:"tr",template:_.template(e("#assignment-jury-item-tpl").html()||""),events:{"click .remove-jury":"onRemove","click .edit-jury":"onEdit"},parameters:{asignacion_especialidad:!1},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"destroy",this.remove),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){if(this.model.id!==r){var e=this.model.toJSON();e.asignacion_especialidad=this.parameters.asignacion_especialidad,this.$el.html(this.template(e))}return this},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),this.$(":input").inputmask()},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(i,o,n){var a=(o.success?"success":"alert",o.success?o.message!==r?o.message:"...":o.errors);if(_.isObject(o.errors)){var s="<ul>";e.each(o.errors,function(e,t){s+="<li>"+t[0]+"</li>"}),s+="</ul>",a=s}o.success!==r&&(o.success?new PNotify({title:"Procesando..",text:a,type:"success",addclass:"stack-custom2"}):new PNotify({title:"Error!",text:a})),t.Misc.removeSpinner({wrap:this.$el,direct:!1})},remove:function(){this.$el.fadeOut("slow",function(){e(this).remove()})},onRemove:function(t){t.preventDefault(),this.model.destroy({processData:!0,wait:!0,patch:!0,data:{_token:e('meta[name="csrf-token"]').attr("content"),codigo_asignacion_jurado:this.model.get("codigo_asignacion_jurado"),codigo_usuario:this.model.get("codigo_usuario")}})},onEdit:function(e){e.preventDefault();var t={};t.codigo_asignacion_jurado=this.model.get("codigo_asignacion_jurado"),t.codigo_usuario=this.model.get("codigo_usuario"),t.lugar_evaluacion=this.$("#lugar_evaluacion_"+this.model.get("codigo_asignacion_jurado")).val(),t.fecha_evaluacion=this.$("#fecha_evaluacion_"+this.model.get("codigo_asignacion_jurado")).val(),t.codigo_especialidad=this.$("#codigo_especialidad_"+this.model.get("codigo_asignacion_jurado")).val(),this.model.save(t,{patch:!0,wait:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.AssignmentJuryListView=Backbone.View.extend({tagName:"table",events:{},parameters:{asignacion_especialidad:!1},initialize:function(e){_.bindAll(this,"beforeRender","render","afterRender"),e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.$formData=null;var t=this;this.render=_.wrap(this.render,function(e){return t.trigger("beforeRender"),e(),t.trigger("afterRender"),t}),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"store",this.storeOne),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){return this.$noResults=this.$(".no-results-filter"),this},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger()},addOne:function(e){var t=new app.AssignmentJuryItemView({model:e,parameters:{asignacion_especialidad:this.parameters.asignacion_especialidad}});this.$el.find("tbody").append(t.render().el),this.ready()},addAll:function(){this.$el.find("tbody").html(""),this.collection.forEach(this.addOne,this)},storeOne:function(e,t){e||(e={});t.length&&(this.$formData=t),e.codigo_registro_fase_usuario=this.parameters.codigo_registro_fase_usuario,this.collection.create(e,{patch:!0,wait:!0})},loadSpinner:function(e,i,r){this.$noResults.css("display","none"),e instanceof Backbone.Collection&&t.Misc.setSpinner(this.$el.find("table"))},responseServer:function(i,o,n){i instanceof Backbone.Collection&&!i.length?this.$noResults.fadeIn("fast"):this.$noResults.css("display","none");var a=(o.success?"success":"alert",o.success?o.message!==r?o.message:"...":o.errors);if(_.isObject(o.errors)){var s="<ul>";e.each(o.errors,function(e,t){s+="<li>"+t[0]+"</li>"}),s+="</ul>",a=s}o.success!==r&&o.success&&this.$formData&&this.clearForm(this.$formData),t.Misc.removeSpinner({wrap:this.$el,direct:!1})},clearForm:function(e){e[0].reset()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.AssignmentListView=Backbone.View.extend({el:"#evaluations-content",template:_.template(e("#list-assignment-tpl").html()||""),events:{"click .btn-search":"search","click .btn-clear":"clear","change .select-program":"onProgram"},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e={};this.$el.html(this.template(e)),this.$assignmentsSearchTable=this.$("#evaluation-search-table"),this.$searchordenpEntrepreneurship=this.$("#emprendimiento"),this.$searchordenpProgram=this.$("#program"),this.$searchordenpPhase=this.$("#phase"),this.$searchordenNumber=this.$("#number_register"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger()},referenceViews:function(){var e=this;this.assignmentsSearchTable=this.$assignmentsSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("evaluacion.asignacion.index")),data:function(t){t.number_register=e.$searchordenNumber.val(),t.emprendimiento=e.$searchordenpEntrepreneurship.val(),t.program=e.$searchordenpProgram.val(),t.phase=e.$searchordenpPhase.val()}},columns:[{data:"numero_registro_convocatoria",name:"numero_registro_convocatoria"},{data:"nombre_usuario",name:"nombre_usuario"},{data:"nombre_convocatoria",name:"nombre_convocatoria"},{data:"nombre_fase",name:"nombre_fase"},{data:"codigo_registro",name:"codigo_registro"}],order:[[0,"desc"]],columnDefs:[{targets:[4],orderable:!1,width:"5%",searchable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlFull(Route.route("evaluacion.asignacion.show",{asignacion:r.codigo_registro}))+'" title="Ver" class="btn btn-default btn-xs text-center"><i class="fa fa-list-alt"></i></a>'}}]})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},search:function(e){e.preventDefault(),this.assignmentsSearchTable.ajax.reload()},clear:function(e){e.preventDefault(),this.$searchordenpEntrepreneurship.val(""),this.$searchordenpProgram.val(""),this.$searchordenpPhase.val(""),this.$searchordenNumber.val(""),this.assignmentsSearchTable.ajax.reload()},onProgram:function(i){i.preventDefault(),null!=e(i.currentTarget).val()&&e.ajax({data:{program:e(i.currentTarget).val()},url:t.Misc.urlFull(Route.route("convocatoria.fase.index")),type:"get",success:function(t){e("#phase").html(""),e("#phase").append(e("<option></option>").text("Seleccione una fase").val(0)),e.each(t,function(i){e("#phase").append('<option value="'+t[i].codigo_fase+'">'+t[i].nombre_fase+"</option>")})}})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.EvaluationDetailView=Backbone.View.extend({el:"#evaluations-content",template:_.template(e("#evaluation-detail-tpl").html()||""),events:{"click .btn-search":"search","click .btn-clear":"clear","click .data-export":"onFilterExport"},parameters:{dataFilter:{},tab:"general"},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e=this.model.toJSON();e.dataFilter=this.parameters.dataFilter,this.$el.html(this.template(e)),this.dataFilter=this.parameters.dataFilter,this.dataFilter.evaluation=this.model.get("codigo_evaluacion_emprendimiento"),this.$evaluationsSearchTable=this.$("#evaluation-list-search-table"),this.$searchordenpEntrepreneurship=this.$("#emprendimiento"),this.$searchordenpEmail=this.$("#email"),this.$searchordenpEvaluated=this.$("#evaluated"),this.$searchordenNumber=this.$("#number_register"),this.$searchordenpDateAssignment=this.$("#fecha_asignacion"),this.$searchordenpDateEvaluation=this.$("#fecha_evaluacion"),this.$searchordenSortby=this.$("#sortby"),this.$searchordenScoring=this.$("#scoring"),this.$searchordenSortby_2=this.$("#sortby_2"),this.$searchordenScoring_2=this.$("#scoring_2"),this.$formFilters=this.$("#form-assignment-filter"),this.model.changed.codigo_evaluacion_emprendimiento!==r&&(this.model.idAttribute="codigo_evaluacion_emprendimiento",this.model.set({codigo_evaluacion_emprendimiento:this.model.get("codigo_evaluacion_emprendimiento")},{silent:!0}),this.referenceViews())},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger()},referenceViews:function(){var i=this;this.evaluationsSearchTable=this.$evaluationsSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("evaluacion.asignacion.index")),data:function(e){e.evaluation=i.model.get("codigo_evaluacion_emprendimiento"),e.emprendimiento=i.$searchordenpEntrepreneurship.val(),e.email=i.$searchordenpEmail.val(),e.evaluated=i.$searchordenpEvaluated.val(),e.number_register=i.$searchordenNumber.val(),e.fecha_asignacion=i.$searchordenpDateAssignment.val(),e.fecha_evaluacion=i.$searchordenpDateEvaluation.val(),e.sortby=i.$searchordenSortby.val(),e.scoring=i.$searchordenScoring.val(),e.sortby_2=i.$searchordenSortby_2.val(),e.scoring_2=i.$searchordenScoring_2.val()}},columns:[{data:"numero_registro_convocatoria",name:"numero_registro_convocatoria"},{data:"nombre_usuario_proyecto",name:"nombre_usuario_proyecto"},{data:"nombre_usuario",name:"nombre_usuario"},{data:"correo_electronico",name:"correo_electronico"},{data:"fecha_asignacion_jurado",name:"fecha_asignacion_jurado"},{data:"fecha_resultado_evaluacion",name:"fecha_resultado_evaluacion"},{data:"puntaje_total_eval_emprendi",name:"puntaje_total_eval_emprendi"}],order:[[5,"asc"]],columnDefs:[{targets:0,width:"10%"},{targets:2,render:function(e,t,i,r){return e+" <br>"+i.correo_electronico}},{targets:3,visible:!1},{targets:[4],width:"10%"},{targets:[5,6],width:"10%"}],fnRowCallback:function(t,i){1==i.evaluation&&e(t).css({color:"#3FC1A5"})}})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},search:function(e){e.preventDefault(),this.evaluationsSearchTable.ajax.reload()},clear:function(e){e.preventDefault(),this.$searchordenpEntrepreneurship.val(""),this.$searchordenpEmail.val(""),this.$searchordenpEvaluated.val(""),this.$searchordenpDateAssignment.val(""),this.$searchordenpDateEvaluation.val(""),this.$searchordenNumber.val(""),this.$searchordenSortby.val(""),this.$searchordenScoring.val(""),this.$searchordenSortby_2.val(""),this.$searchordenScoring_2.val(""),this.evaluationsSearchTable.ajax.reload()},onFilterExport:function(e){e.preventDefault(),data=t.Misc.formToJson(this.$formFilters),data.evaluation=this.model.get("codigo_evaluacion_emprendimiento"),t.Misc.redirect(t.Misc.urlFull(Route.route("evaluacion.asignacion.exportar",data)))}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.EvaluationListView=Backbone.View.extend({el:"#evaluations-content",template:_.template(e("#list-evaluation-tpl").html()||""),events:{},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e={};this.$el.html(this.template(e)),this.$evaluationsSearchTable=this.$("#evaluations-list-search-table"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger()},referenceViews:function(){this.evaluationsSearchTable=this.$evaluationsSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("evaluacion.index")),data:function(e){}},columns:[{data:"nombre_convocatoria",name:"nombre_convocatoria"},{data:"nombre_evaluacion_emprendimiento",name:"nombre_evaluacion_emprendimiento"},{data:"contador_asignados",name:"contador_asignados"},{data:"contador_evaluados",name:"contador_evaluados"},{data:"pendientes",name:"pendientes"}],order:[[1,"desc"],[2,"desc"]],columnDefs:[{targets:[0],width:"30%",searchable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlFull(Route.route("evaluacion.show",{evaluacion:r.codigo_evaluacion_emprendimiento}))+'">'+e+"</a>"}}]})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},search:function(e){e.preventDefault(),this.evaluationsSearchTable.ajax.reload()},clear:function(e){e.preventDefault(),this.evaluationsSearchTable.ajax.reload()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.AgreementView=Backbone.View.extend({el:"#marketplaces-content",template:_.template(e("#marketplace-agreement-tpl").html()||""),templateShow:_.template(e("#marketplace-agreement-show-tpl").html()||""),events:{"click .btn-change":"onConfirm"},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.discussionList=new app.DiscussionSaleAgreementList;var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$el.html(this.template({})),this.$wrapperDiscussion=this.$("#wrapper-sale-agreement-discussion"),this.$wrapperAgreement=this.$("#wrapper-render-agreement"),this.discussionListView=new app.DiscussionListView({el:this.$wrapperDiscussion,collection:this.discussionList,parameters:{formDiscussion:"#form-discussion-sale-greement",dataFilter:{codigo_acuerdo_compra:this.model.get("codigo_acuerdo_compra")}}}),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),"function"==typeof t.initComponent.autosizeTrigger&&t.initComponent.autosizeTrigger()},referenceViews:function(){if(this.model.get("codigo_estado")==t._tp.getStateAgreement.confirmed||this.model.get("codigo_estado")==t._tp.getStateAgreement.active){var e=this.model.toJSON();e.dataFilter=this.parameters.dataFilter,this.$wrapperAgreement.html(this.templateShow(e))}else this.agreementEditView instanceof Backbone.View&&(this.agreementEditView.stopListening(),this.agreementEditView.undelegateEvents()),this.agreementEditView=new app.EditSaleAgreementView({model:this.model}),this.agreementEditView.render()},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},onConfirm:function(e){e.preventDefault();var t=this;new PNotify({title:"Confirmación",text:"¿Estas seguro de confirmar este acuerdo?",icon:"glyphicon glyphicon-question-sign",type:"info",hide:!1,addclass:"dark",confirm:{confirm:!0},buttons:{closer:!1,sticker:!1},history:{history:!1},addclass:"stack-modal dark",stack:{dir1:"down",dir2:"right",modal:!1}}).get().on("pnotify.confirm",function(){t.onChangeState(e)}).on("pnotify.cancel",function(){})},onChangeState:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);i.codigo_acuerdo_compra=this.model.get("codigo_acuerdo_compra"),this.model.save(i,{patch:!0,wait:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceAssignmentDetailView=Backbone.View.extend({el:"#marketplace-assignment-content",events:{"submit #form-assignment-marketplace-member":"onAddAssignment","focusout #email":"onValidateEmail"},parameters:{codigo_registro_fase:null},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.emailOld="",this.assignmentList=new app.MarketplaceAssignmentList,this.configAlert={wrapper:"#main-wrap",closeTime:15e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$wrapperAssignments=this.$("#wrapper-assignment-members"),this.$formAssignment=this.$("#form-assignment-marketplace-member"),this.$fldEmail=this.$("#email"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){this.$(":input").inputmask()},referenceViews:function(){this.assignmentListView=new app.MarketplaceAssignmentListView({el:this.$wrapperAssignments,collection:this.assignmentList,parameters:{codigo_registro_fase:this.parameters.codigo_registro_fase}}),this.assignmentListView.render(),this.assignmentList.fetch({data:{codigo_registro_fase:this.parameters.codigo_registro_fase},reset:!0})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},onAddAssignment:function(i){return i.preventDefault(),!!validator.checkAll(e(i.target))&&void e.when(this.onValidateEmail()).done(function(r){var o=t.Misc.formToJson(i.target);o.codigo_usuario=r.codigo_usuario,r.success&&this.assignmentList.trigger("store",o,e(i.target));
}.bind(this))},onValidateEmail:function(i){var o=this,n=i!==r?e(i.currentTarget):this.$("#email"),a=n.val(),s={email:a};return this.validateEmail(s,function(e,i,r){t.Misc.removeSpinner({wrap:o.$formAssignment,direct:!0}),e?validator.unmark(n):validator.mark(n,"El email ingresado no se encuentra registrado"),this.emailOld=a})},validateEmail:function(o,n){var a=this,s=!0,c=this.configAlert,l={email:""};if(_.isObject(o)&&_.extend(l,o),t.Misc.isEmail(l.email))return t.Misc.setSpinner(a.$formAssignment),e.get(i.url+Route.route("usuario.valid.email"),l,function(t){if(t.success!==r){var i=t.success?"success":"alert",o=t.success?t.message!==r?t.message:"":t.errors;if(_.isObject(t.errors)){var a="<ul>";e.each(t.errors,function(e,t){a+="<li>"+t[0]+"</li>"}),a+="</ul>",o=a}var l={text:o,type:i};_.extend(c,l),t.success||(s=!1)}"function"==typeof n&&n.call(null,s,c,t)})},cleanfields:function(){this.$("#email").val(""),this.$("#codigo_usuario").val("")}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceAssignmentListView=Backbone.View.extend({tagName:"table",events:{},parameters:{codigo_registro_fase:null},initialize:function(e){_.bindAll(this,"beforeRender","render","afterRender"),e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.$formData=null,this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500};var t=this;this.render=_.wrap(this.render,function(e){return t.trigger("beforeRender"),e(),t.trigger("afterRender"),t}),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"store",this.storeOne),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){return this.$noResults=this.$(".no-results-filter"),this},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){},addOne:function(e,t,i){if(!_.isUndefined(e.id)){var r=new app.MarketplaceAssignmentMemberView({model:e});this.$el.find("tbody").append(r.render().el),this.ready()}},addAll:function(){this.$el.find("tbody").html(""),this.collection.forEach(this.addOne,this)},storeOne:function(e,t){e||(e={});e.codigo_registro_fase_usuario=this.parameters.codigo_registro_fase,t.length&&(this.$formData=t),this.collection.create(e,{patch:!0,wait:!0})},loadSpinner:function(e,i,r){this.$noResults.css("display","none"),e instanceof Backbone.Collection&&t.Misc.setSpinner(this.$el)},responseServer:function(i,o,n){i instanceof Backbone.Collection&&!i.length?this.$noResults.fadeIn("fast"):this.$noResults.css("display","none");var a=o.success?"success":"alert",s=o.success?o.message!==r?o.message:"...":o.errors;if(_.isObject(o.errors)){var c="<ul>";e.each(o.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};if(_.extend(this.configAlert,l),t.Misc.removeSpinner({wrap:this.$el,direct:!1}),o.success!==r){if(!o.success)return t.Misc.showAlertBox(this.configAlert),!1;t.Misc.showAlertBox(this.configAlert),this.$formData&&this.clearForm(this.$formData)}},clearForm:function(e){e[0].reset()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceAssignmentMemberView=Backbone.View.extend({tagName:"tr",template:_.template(e("#marketplace-assignment-member-tpl").html()||""),events:{"click .remove-member":"onRemove"},parameters:{},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.listenTo(this.model,"destroy",this.remove),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this},remove:function(){this.$el.fadeOut("fast",function(){this.$el.remove()}.bind(this))},loadSpinner:function(e,i,r){e instanceof Backbone.Model&&t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1})},onRemove:function(i){i.preventDefault();var o=new app.ConfirmWindow({model:this.model,parameters:{template:_.template(e("#msg-confirm-remove-member-tpl").html()||""),titleConfirm:"¡Quitar integrante!",callBack:function(e,i,o){e&&t.Misc.showAlertBox({text:i.message!==r?i.message:"...",type:"success"})}}});o.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceAssignmentsView=Backbone.View.extend({el:"#marketplace-assignment-content",events:{"submit #form-assignments-members-filter":"onFilter","click .btn-clear-filter":"onClearFilter"},parameters:{dataFilter:{}},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters))},render:function(){this.$assignmentsTable=this.$("#assignments-marketplace-table"),this.$formFilter=this.$("#form-assignments-members-filter"),this.referenceViews()},referenceViews:function(){var e=this;this.gridAssignments=this.$assignmentsTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("convocatoria.usuario.index")),data:function(i){i.program=t._tp.getProgram.invitation_entrepreneurs,i.phase=t._tp.getPhases.three_challenge,i.number_register=e.$formFilter.find("#number_register").val(),i.emprendimiento=e.$formFilter.find("#emprendimiento").val()}},columns:[{data:"numero_registro_convocatoria",name:"numero_registro_convocatoria"},{data:"nombre_entidad",name:"nombre_entidad"},{data:"nombre_usuario",name:"nombre_usuario"}],order:[[0,"asc"]],columnDefs:[{targets:0,width:"10%"},{targets:3,width:"10%",orderable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlFull(Route.route("marketplace.asignaciones.show",{asignaciones:r.codigo_registro_fase}))+'" title="Asignar integrantes" class="btn btn-default btn-xs" data-turn="false"><i class="fa fa-file-text-o"></i></a>'}}],fnRowCallback:function(e,t){}})},onFilter:function(e){e.preventDefault(),this.gridAssignments.ajax.reload()},onClearFilter:function(e){e.preventDefault(),this.$formFilter.find(":input").not(":button, :submit, :reset, :hidden, :checkbox, :radio").val(""),this.$formFilter[0].reset(),this.gridAssignments.ajax.reload()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceEvaluationView=Backbone.View.extend({el:"#marketplaces-evaluation-content",template:_.template(e("#marketplace-evaluation-tpl").html()||""),events:{"submit #form-create-eval-purchase":"onStore"},initialize:function(e){this.$wrapperForm=this.$("#wrapper-form-evaluation"),this.listenTo(this.model,"change:itemsevaluacion",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer)},render:function(){var e=this.model.toJSON();this.$wrapperForm.html(this.template(e))},loadSpinner:function(){t.Misc.setSpinner(this.$wrapperForm)},responseServer:function(i,o,n){t.Misc.removeSpinner({wrap:this.$wrapperForm,direct:!0});var a=(o.success?"success":"alert",o.success?o.message!==r?o.message:"...":o.errors);if(_.isObject(o.errors)){var s="<ul>";e.each(o.errors,function(e,t){s+="<li>"+t[0]+"</li>"}),s+="</ul>",a=s}_.isUndefined(o.success)||(o.success?new PNotify({title:"La evaluación ha sido modificada exitosamente!!!",text:a,type:"success",addclass:"stack-custom2"}):new PNotify({title:"Error",text:a}))},onStore:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);this.model.save(i,{wait:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceListView=Backbone.View.extend({el:"#marketplaces-content",template:_.template(e("#marketplace-list-tpl").html()||""),templateConfirm:_.template(e("#active-confirm-tpl").html()||""),events:{"click .btn-search":"search","click .btn-clear":"clear","click .data-export":"onFilterExport","click .active-product":"onConfirm"},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e={};this.$el.html(this.template(e)),this.$productsSearchTable=this.$("#products-search-table"),this.$searchordenpCategory=this.$("#category"),this.$searchordenpNameProduct=this.$("#name_product"),this.$searchordenpState=this.$("#state"),this.$formFilters=this.$("#form-product-filter"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger()},referenceViews:function(){var i=this;this.productsSearchTable=this.$productsSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("marketplace.index")),data:function(e){e.category=i.$searchordenpCategory.val(),e.name_product=i.$searchordenpNameProduct.val(),e.state=i.$searchordenpState.val()}},columns:[{data:"nombre_producto",name:"nombre_producto"},{data:"nombre_categoria_producto",name:"nombre_categoria_producto"},{data:"nombre_estado",name:"nombre_estado"}],order:[[1,"desc"]],columnDefs:[{targets:0,orderable:!1,render:function(e,i,r,o){return r.codigo_estado==t._tp.getState.review?'<a href="'+t.Misc.urlFull(Route.route("marketplace.show",{marketplace:r.url_producto}))+'" title="Ver producto" style="color:#C9302C">'+r.nombre_producto+"</a>":r.codigo_estado==t._tp.getState.active?'<a href="'+t.Misc.urlFull(Route.route("marketplace.show",{marketplace:r.url_producto}))+'" title="Ver producto">'+r.nombre_producto+"</a>":'<a href="'+t.Misc.urlFull(Route.route("marketplace.show",{marketplace:r.url_producto}))+'" title="Ver producto">'+r.nombre_producto+"</a>"}},{targets:2,orderable:!1,render:function(e,i,r,o){return r.codigo_estado==t._tp.getState.review?'<button type="button" class="btn btn-default active-product" data-register="'+r.codigo_producto+'">Activar producto</button>':r.nombre_estado}}],fnRowCallback:function(i,r){r.codigo_estado==t._tp.getState.review&&e(i).css({color:"#C9302C"}),r.codigo_estado==t._tp.getState.active&&e(i).css({color:"#3FC1A5"})}})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},search:function(e){e.preventDefault(),this.productsSearchTable.ajax.reload()},clear:function(e){e.preventDefault(),this.$searchordenpCategory.val(""),this.$searchordenpNameProduct.val(""),this.$searchordenpState.val(""),this.productsSearchTable.ajax.reload()},onConfirm:function(i){i.preventDefault(),this.productModel=new app.ProductModel;var o=this,n={codigo_producto:e(i.currentTarget).data("register")};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.productModel,parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){o.productModel.save(n,{patch:!0,wait:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};_.extend(o.configAlert,l),n.success!==r&&(n.success?(t.Misc.showAlertBox(_.extend({title:"Estado..."},o.configAlert)),o.productsSearchTable.ajax.reload(null,!1)):t.Misc.showAlertBox(_.extend({title:"Error!"},o.configAlert)))}})}}}),this.acceptConfirm.render()},onFilterExport:function(e){e.preventDefault(),data=t.Misc.formToJson(this.$formFilters),t.Misc.redirect(t.Misc.urlFull(Route.route("marketplace.exportar",data)))}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceTransactionListView=Backbone.View.extend({el:"#marketplaces-content",template:_.template(e("#transactions-list-tpl").html()||""),events:{"click .btn-search":"search","click .btn-clear":"clear","click .data-export":"onFilterExport"},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e={};this.$el.html(this.template(e)),this.$productsSearchTable=this.$("#transactions-search-table"),this.$searchordenpCategory=this.$("#category"),this.$searchordenpNameProduct=this.$("#name_product"),this.$searchordenpState=this.$("#state"),this.$searchordenpStatePurchase=this.$("#state_purchase"),this.$searchordenNumber=this.$("#number_register"),this.$formFilters=this.$("#form-transactions-filter"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger()},referenceViews:function(){var i=this;this.productsSearchTable=this.$productsSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("marketplace.transacciones.index")),data:function(e){e.number_register=i.$searchordenNumber.val(),e.category=i.$searchordenpCategory.val(),e.name_product=i.$searchordenpNameProduct.val(),e.state=i.$searchordenpState.val(),e.state_purchase=i.$searchordenpStatePurchase.val(),e.datatables=!0}},columns:[{data:"codigo_compra",name:"codigo_compra"},{data:"nombre_comprador",name:"nombre_comprador"},{data:"nombre_vendedor",name:"nombre_vendedor"},{data:"nombre_producto",name:"nombre_producto"},{data:"nombre_categoria_producto",name:"nombre_categoria_producto"},{data:"state_purchase",name:"state_purchase"},{data:"codigo_acuerdo_compra",name:"codigo_acuerdo_compra"}],order:[[0,"desc"]],columnDefs:[{targets:[6],orderable:!1,width:"5%",render:function(e,i,r,o){if(null!==r.codigo_acuerdo_compra){var n="";return n+='<a href="'+t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.show",{acuerdo:r.codigo_acuerdo_compra}))+'" title="Acuerdo" class="btn btn-default btn-xs"><i class="fa fa-file-text-o"></i></a>',n+='<a href="'+t.Misc.urlFull(Route.route("marketplace.transacciones.evaluacion.show",{evaluacion:r.codigo_compra}))+'" title="Evaluación" class="btn btn-default btn-xs"><i class="fa fa-file-text"></i></a>'}return""}}],fnRowCallback:function(i,r){r.state_agreement==t._tp.getStateAgreement.confirm&&e(i).css({color:"#C9302C"}),r.state_agreement==t._tp.getStateAgreement.confirmed&&e(i).css({color:"#3FC1A5"})}})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})},search:function(e){e.preventDefault(),this.productsSearchTable.ajax.reload()},clear:function(e){e.preventDefault(),this.$searchordenpCategory.val(""),this.$searchordenpNameProduct.val(""),this.$searchordenpState.val(""),this.$searchordenNumber.val(""),this.$searchordenpStatePurchase.val(""),this.productsSearchTable.ajax.reload()},onFilterExport:function(e){e.preventDefault(),data=t.Misc.formToJson(this.$formFilters),t.Misc.redirect(t.Misc.urlFull(Route.route("marketplace.transacciones.exportar",data)))}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceVoucherDetailView=Backbone.View.extend({el:"#marketplace-voucher-content",template:_.template(e("#marketplace-voucher-tpl").html()||""),events:{},parameters:{codigo_compra:null},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.voucherList=new app.PurchasesList,this.configAlert={wrapper:"#main-wrap",closeTime:15e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$wrapperVouchers=this.$("#wrapper-voucher-detail"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){this.$(":input").inputmask()},referenceViews:function(){this.voucherListView=new app.MarketplaceVoucherListView({el:this.$wrapperVouchers,collection:this.voucherList,parameters:{codigo_compra:this.parameters.codigo_compra}}),this.voucherListView.render(),this.voucherList.fetch({data:{voucher:this.parameters.codigo_detalle_voucher},reset:!0})},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceVoucherListView=Backbone.View.extend({tagName:"table",events:{},parameters:{codigo_compra:null},initialize:function(e){_.bindAll(this,"beforeRender","render","afterRender"),e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.$formData=null,this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500};var t=this;this.render=_.wrap(this.render,function(e){return t.trigger("beforeRender"),e(),t.trigger("afterRender"),t}),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"store",this.storeOne),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){return this.$noResults=this.$(".no-results-filter"),this},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){},addOne:function(e,t,i){var r=new app.MarketplaceVoucherPurchaseView({model:e});this.$el.find("tbody").append(r.render().el),this.ready()},addAll:function(){this.$el.find("tbody").html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(e,i,r){this.$noResults.css("display","none"),e instanceof Backbone.Collection&&t.Misc.setSpinner(this.$el)},responseServer:function(i,o,n){i instanceof Backbone.Collection&&!i.length?this.$noResults.fadeIn("fast"):this.$noResults.css("display","none");var a=o.success?"success":"alert",s=o.success?o.message!==r?o.message:"...":o.errors;if(_.isObject(o.errors)){var c="<ul>";e.each(o.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};if(_.extend(this.configAlert,l),t.Misc.removeSpinner({wrap:this.$el,direct:!1}),o.success!==r){if(!o.success)return t.Misc.showAlertBox(this.configAlert),!1;t.Misc.showAlertBox(this.configAlert),this.$formData&&this.clearForm(this.$formData)}}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceVoucherPurchaseView=Backbone.View.extend({tagName:"tr",template:_.template(e("#marketplace-voucher-purchase-tpl").html()||""),events:{},parameters:{},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.listenTo(this.model,"destroy",this.remove),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this},remove:function(){this.$el.fadeOut("fast",function(){this.$el.remove()}.bind(this))},loadSpinner:function(e,i,r){e instanceof Backbone.Model&&t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MarketplaceVouchersView=Backbone.View.extend({el:"#marketplace-voucher-content",events:{"click .btn-search":"search","click .btn-clear":"clear"},parameters:{dataFilter:{}},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters))},render:function(){this.$vouchersTable=this.$("#vouchers-marketplace-table"),this.getUserMail=this.$("#correo_electronico"),this.getEmprendimiento=this.$("#emprendimiento"),this.referenceViews()},referenceViews:function(){var e=this;this.gridVouchers=this.$vouchersTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("marketplace.vouchers.index")),data:function(t){t.correo_electronico=e.getUserMail.val(),t.emprendimiento=e.getEmprendimiento.val()}},columns:[{data:"codigo_detalle_voucher",name:"codigo_detalle_voucher"},{data:"nombre_usuario",name:"nombre_usuario"},{data:"correo_electronico",name:"correo_electronico"},{data:"nombre_emprendimiento",name:"nombre_emprendimiento"},{data:"valor_detalle_voucher",name:"valor_detalle_voucher"},{data:"saldo_detalle_voucher",name:"saldo_detalle_voucher"},{data:"estado",name:"estado"}],order:[[0,"asc"]],columnDefs:[{targets:0,width:"10%",render:function(e,i,r,o){return'<a href="'+t.Misc.urlFull(Route.route("marketplace.vouchers.show",{vouchers:r.codigo_detalle_voucher}))+'" title="Ver compra">'+r.codigo_detalle_voucher+"</a>"}},{targets:4,render:function(e,i,r,o){return t.copCurrencyF.to(parseFloat(r.valor_detalle_voucher))}},{targets:5,render:function(e,i,r,o){return t.copCurrencyF.to(parseFloat(r.saldo_detalle_voucher))}},{width:"10%",orderable:!1,render:function(e,t,i,r){}}],fnRowCallback:function(e,t){}})},search:function(e){e.preventDefault(),this.gridVouchers.ajax.reload()},clear:function(e){e.preventDefault(),this.getUserMail.val(""),this.getEmprendimiento.val(""),this.gridVouchers.ajax.reload()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.BaseMenuView=Backbone.View.extend({el:"#menu-content",template:_.template(e("#menu-list-tpl").html()||""),events:{},initialize:function(){this.menuList=new app.MenuList,this.menuSitemapList=new app.MenuList},render:function(){var e={};this.$el.html(this.template(e)),this.referenceViews()},referenceViews:function(){this.menuPlatformListView instanceof Backbone.View&&(this.menuPlatformListView.stopListening(),this.menuPlatformListView.undelegateEvents()),this.menuPlatformListView=new app.MenuPlatformListView({collection:this.menuList,parameters:{dataFilter:{}}}),this.menuPlatformListView.render(),this.menuPlatformListView.trigger("getdata"),this.menuList.fetch({data:{type:2},reset:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MenuHideView=Backbone.View.extend({el:"#menu-content",template:_.template(e("#menu-confirm-hide-tpl").html()||""),parameters:{titleConfirm:"Eliminar Menu"},initialize:function(e){_.bindAll(this,"render")},render:function(){_this=this;var t={};return this.$el.find(".content-modal").html(this.template(t)),this.$el.find(".inner-title-modal").html(this.parameters.titleConfirm),this.$el.modal("show"),e(this.el).off(),this.delegateEvents({"click .confirm-action":"onConfirm"}),new PNotify({title:"Eliminar Menu",text:this.template(t),icon:"glyphicon glyphicon-question-sign",hide:!1,confirm:{confirm:!0,buttons:[{text:"Ok",addClass:"",promptTrigger:!0,click:function(e){alert("coso"),e.remove()}},{text:"Cancel",addClass:"",click:function(e){e.remove(),e.get().trigger("pnotify.cancel",e)}}]},buttons:{closer:!1,sticker:!1},history:{history:!1},addclass:"stack-modal",stack:{dir1:"down",dir2:"right",modal:!1}}).get().on("pnotify.confirm",function(){}).on("pnotify.cancel",function(){notice.pnotify_remove()}),this},onCancel:function(e){e.preventDefault()},onConfirm:function(t){t.preventDefault(),this.$el.modal("hide"),this.model.destroy({processData:!0,wait:!0,data:{_token:e('meta[name="csrf-token"]').attr("content")}})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MenuPlatformItemView=Backbone.View.extend({template:_.template(e("#menu-item-list-tpl").html()||""),events:{"click .menu-post-hide":"onHide"},initialize:function(e){_.isObject(e.parameters)&&_.extend(this.parameters,e.parameters),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500},this.confirmHide=new app.MenuHideView({model:this.model}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$el)},remove:function(){var e=this;this.$el.fadeOut("normal",function(){e.$el.remove()})},onHide:function(e){e.preventDefault(),this.confirmHide.render()},responseServer:function(i,o,n){var a=o.success?"":o.errors,s=o.success?"success":"alert";if(_.isObject(o.errors)){var c="<ul>";e.each(o.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",a=c}var l={text:a,type:s};_.extend(this.configAlert,l),this.$el.find("#spinner-load-posts").remove(),t.Misc.removeSpinner({wrap:this.$el,direct:!0}),o.success!==r&&(o.success?this.remove():o.success||new PNotify({title:"ADVERTENCIA",type:"info",text:this.configAlert.text,addclass:"dark",styling:"bootstrap3",hide:!0,mobile:{swipe_dismiss:!1}}))}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MenuPlatformListView=Backbone.View.extend({el:"#menu-content",attributes:{},events:{},initialize:function(){this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"all",this.render)},render:function(){return this.$menuplatform=this.$("#menu-list-platform"),this.$spinnerPosts=e("<div>").attr("id","spinner-load-posts"),this},addOne:function(e){var t=new app.MenuPlatformItemView({model:e,attributes:{}});this.$menuplatform.append(t.render().el)},addAll:function(){this.$menuplatform.html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(){t.Misc.setSpinner(this.$spinnerPosts)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MenuSitemapItemView=Backbone.View.extend({tagName:"dd",className:"accordion-navigation-theme",template:_.template(e("#menu-item-sitemap-list-tpl").html()||""),render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.MenuSitemapListView=Backbone.View.extend({el:"#menu-content",attributes:{},events:{},initialize:function(){this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"all",this.render)},render:function(){return this.$menusitemap=this.$("#menu-list-sitemap"),this},addOne:function(e){var t=new app.MenuSitemapItemView({model:e,attributes:{}});this.$menusitemap.append(t.render().el)},addAll:function(){this.$menusitemap.html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CategoryProductItemView=Backbone.View.extend({tagName:"tr",template:_.template(e("#category-product-item-tpl").html()||""),events:{},parameters:{dataFilter:{}},initialize:function(e){_.isObject(e.parameters)&&_.extend(this.parameters,e.parameters),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return e.dataFilter=this.parameters.dataFilter,this.$el.html(this.template(e)),this},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1})},remove:function(){this.$el.fadeOut("slow",function(){e(this).remove()})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.CategoryProductListView=Backbone.View.extend({tagName:"ul",events:{"change .valid-checkbox":"onValidCheck","ifChecked .valid-checkbox":"onValidCheck"},parameters:{},initialize:function(e){_.isObject(e.parameters)&&_.extend(this.parameters,e.parameters),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"all",this.render)},render:function(){return this.$noResults=this.$(".no-results-filter"),this},addOne:function(i){var r=new app.CategoryProductItemView({model:i,parameters:{dataFilter:this.parameters.dataFilter}});this.$el.find("tbody").append(r.render().el),"function"==typeof t.initComponent.icheckTrigger&&_.has(e.fn,"iCheck")&&t.initComponent.icheckTrigger()},addAll:function(){this.$el.find("tbody").html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$("table"))},responseServer:function(e,i,r){e instanceof Backbone.Collection&&!e.length?this.$noResults.fadeIn("fast"):this.$noResults.css("display","none"),t.Misc.removeSpinner({wrap:this.$("table"),direct:!1})},onValidCheck:function(t){var i=e(t.target);if(e(".valid-checkbox:checked").length>3){if(i.data("iCheck")!=r)return void setTimeout(function(){i.iCheck("uncheck")},1);i.prop("checked",!1)}}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramCommitmentView=Backbone.View.extend({el:"#programs-content",template:_.template(e("#program-commitment-tpl").html()||""),templateConfirm:_.template(e("#commitment-confirm-tpl").html()||""),events:{"submit #form-program-commitment":"onStore","click .closed-commitment":"onConfirm"},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e=this.model.toJSON();e.dataFilter=this.parameters.dataFilter,this.$el.html(this.template(e)),this.$formCommitment=this.$("#form-program-commitment")},beforeRender:function(){},afterRender:function(){this.ready()},loadSpinner:function(e,i,r){e instanceof Backbone.Model&&t.Misc.setSpinner(this.$formCommitment)},ready:function(){"function"==typeof t.initComponent.select2Trigger&&_.has(e.fn,"select2")&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),"function"==typeof t.initComponent.autosizeTrigger&&t.initComponent.autosizeTrigger(),"function"==typeof t.initComponent.icheckTrigger&&t.initComponent.icheckTrigger()},referenceViews:function(){},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$formCommitment,direct:!0}),this.$formCommitment.find(":submit").removeClass("disabled");
},onStore:function(i){i.preventDefault(),this.$formCommitment.find(":submit").addClass("disabled");var o=t.Misc.formToJson(i.target);o.codigo_registro_fase_usuario=this.model.get("codigo_registro_fase_usuario"),this.model.save(o,{patch:!0,wait:!0,success:function(t,i){var o=(i.success?"success":"alert",i.success?i.message!==r?i.message:"...":i.errors);if(_.isObject(i.errors)){var n="<ul>";e.each(i.errors,function(e,t){n+="<li>"+t[0]+"</li>"}),n+="</ul>",o=n}i.success!==r&&(i.success?new PNotify({title:"Estado...",text:o,type:"success",addclass:"stack-custom2"}):new PNotify({title:"Error!",text:o}))}})},onConfirm:function(i){i.preventDefault();var o=t.Misc.formToJson(this.$formCommitment);o.codigo_registro_fase_usuario=this.model.get("codigo_registro_fase_usuario"),o.action="close",_this=this,this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:this.templateConfirm(this.model.toJSON()),titleConfirm:"Confirmación",onConfirm:function(){_this.model.save(o,{patch:!0,wait:!0,success:function(i,o){t.Misc.removeSpinner({wrap:_this.$el,direct:!1});var n=(o.success?"success":"alert",o.success?o.message!==r?o.message:"...":o.errors);if(_.isObject(o.errors)){var a="<ul>";e.each(o.errors,function(e,t){a+="<li>"+t[0]+"</li>"}),a+="</ul>",n=a}o.success!==r&&(o.success?new PNotify({title:"Estado...",text:n,type:"success",addclass:"stack-custom2"}):new PNotify({title:"Error!",text:n}))}})}}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramCreateEditView=Backbone.View.extend({el:"#programs-content",templateSurvey:_.template(e("#survey-program-tpl").html()||""),templateUrlExternal:_.template(e("#url-external-program-tpl").html()||""),events:{"submit #form-program":"addProgram","change #tipo_convocatoria":"onFields"},parameters:{codigo_convocatoria:null},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.model.id&&this.fieldsShow(this.$el.find("#tipo_convocatoria").val()),this.listenTo(this.model,"change:codigo_convocatoria",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$wrapperProgramPhases=this.$("#wrapper-render-phases"),this.$wrapperImgToCrop=this.$("#wrap-program-uploader-tocrop"),this.$formCreate=this.$("#form-program"),this.ready(),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready(),this.setImgUploaderCrop()},ready:function(){"function"==typeof t.initComponent.icheckTrigger&&t.initComponent.icheckTrigger(),this.$(":input").inputmask()},referenceViews:function(){this.programPhasesListView=new app.ProgramPhasesListView({el:this.$wrapperProgramPhases,model:this.model,collection:this.collection}),this.programPhasesListView.render()},loadSpinner:function(){t.Misc.setSpinner(this.$el)},addProgram:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);this.model.save(i,{wait:!0,patch:!0})},onFields:function(t){t.preventDefault(),this.fieldsShow(e(t.target).val())},fieldsShow:function(i){var r=this.$el.find("#url-external-program"),o=this.$el.find("#survey-program");i==t._tp.typeProgram.external&&(r.html(this.templateUrlExternal),e("#survey-section").remove()),i==t._tp.typeProgram.internal&&(o.html(this.templateSurvey),e("#url-external-section").remove())},responseServer:function(i,o,n){t.Misc.removeSpinner({wrap:this.$el,direct:!1});var a=o.success?"success":"alert",s=o.success?o.message!==r?o.message:"...":o.errors;if(_.isObject(o.errors)){var c="<ul>";e.each(o.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};if(_.extend(this.configAlert,l),o.success!==r){if(!o.success)return t.Misc.showAlertBox(this.configAlert),!1;t.Misc.showAlertBox(this.configAlert),t.Misc.redirect(app.AppRouter.navigate(Route.route("convocatoria.edit",{convocatoria:this.model.get("codigo_convocatoria")})))}},setImgUploaderCrop:function(){var o=this;this.$wrapperImgToCrop.imageUploaderCrop({formCrop:this.$("#form-program"),imgCrop:this.$("#img-program-tocrop"),previewImg:this.$("#program-preview-tocrop"),uploaderImg:this.$("#uploader-program-image"),templateImgUploader:"qq-img-uploader-crop-template",btnToCrop:this.$("#btn-to-crop"),configImg:{maxWidthImg:2360,maxHeightImg:1416,minWidthImg:590,minHeightImg:354},uploadding:{inputName:"file",endpoint:i.url+Route.route("file.temp"),customHeaders:{"X-CSRF-TOKEN":e('meta[name="csrf-token"]').attr("content"),"X-XSRF-TOKEN":t.Misc.getCsrf().getCookie("XSRF-TOKEN")},params:{_token:e('meta[name="csrf-token"]').attr("content")}},cropping:{endpoint:i.url+Route.route("file.crop"),params:{}},extraDropzones:[this.$("#image-crop-program")],callbacks:{onLoadImg:function(e,i,r){t.Misc.setSpinner(e)},onCompleteLoad:function(e,i,r,o){e.find(".qq-uploader").css({border:"none"}),t.Misc.removeSpinner({wrap:e,direct:!1}),o.success&&t.Misc.showAlertBox({text:"La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!",type:"info"})},onCropping:function(e){t.Misc.setSpinner(this.$element.find(".iuc__content-image-to-crop"))},onCropComplete:function(i,n,a){var s={},c=n.success?"success":"alert",l=n.success?n.message!==r?n.message:"":n.errors;if(_.isObject(n.errors)){var d="<ul>";e.each(n.errors,function(e,t){d+="<li>"+t[0]+"</li>"}),d+="</ul>",l=d}var u={wrapper:this.$element.find(".iuc__content-image-to-crop"),text:l,type:c};s=e.extend({},o.configAlert,u),n.success!==r&&(n.success?(o.$('[name="imagen_convocatoria"]').val(n.file_path),t.Misc.showAlertBox(s)):t.Misc.showAlertBox(s)),t.Misc.removeSpinner({wrap:this.$element.find(".iuc__content-image-to-crop"),direct:!1})},onCropError:function(i,r,n){var a={},s={wrapper:this.$element.find(".iuc__content-image-to-crop"),text:"La imagen no puede ser ajustada.",type:"alert",close:!0};a=e.extend({},o.configAlert,s),t.Misc.removeSpinner({wrap:this.$element.find(".iuc__content-image-to-crop"),direct:!1}),t.Misc.showAlertBox(a)}},showMessage:function(e){return t.Misc.alertDialog({text:e})},showConfirm:function(e){var i=new qq.Promise;return t.Misc.confirmDialog({text:e,onConfirm:function(e,t){return i.success(t)},onCancel:function(){return i.failure()}}),i},showPrompt:function(e,i){var r=new qq.Promise;return t.Misc.promptDialog({text:e,prompt_default:i,onConfirm:function(e,t){return r.success(t)},onCancel:function(){return r.failure("")}}),r}})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramDetailView=Backbone.View.extend({el:"#programs-content",template:_.template(e("#program-detail-tpl").html()||""),templateAldea:_.template(e("#program-participants-tpl").html()||""),templateProgramUser:_.template(e("#program-user-tpl").html()||""),templateProgramEntity:_.template(e("#program-entity-tpl").html()||""),templateConfirm:_.template(e("#turn-confirm-tpl").html()||""),events:{"click .btn-search":"search","click .btn-clear":"clear","click .data-export":"onFilterExport","click .confirm-turn":"onConfirm"},parameters:{dataFilter:{},tab:"inscritos"},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),!_.isUndefined(t)&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change",this.render),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e=this.model.toJSON();if(e.dataFilter=this.parameters.dataFilter,this.$el.html(this.template(e)),this.model.changed.codigo_convocatoria!==r&&(this.model.idAttribute="codigo_convocatoria",this.model.set({codigo_convocatoria:this.model.get("codigo_convocatoria")},{silent:!0})),this.model.get("codigo_orientacion_convocatoria")==t._tp.orientationProgram.user)switch(this.model.get("codigo_convocatoria")){default:this.$("#grid-container").html(this.templateProgramUser(this.model.toJSON())),this.$searchordenEmail=this.$("#email"),this.$searchordenPhase=this.$("#phase"),this.$searchordenNumber=this.$("#number_register"),this.$searchordenCity=this.$("#city"),this.renderProgramUser()}else switch(this.model.get("codigo_convocatoria")){case t._tp.getProgram.invitation_entrepreneurs:this.$("#grid-container").html(this.templateAldea(this.model.toJSON())),this.$searchordenEmail=this.$("#email"),this.$searchordenPhase=this.$("#phase"),this.$searchordenNumber=this.$("#number_register"),this.$searchordenEntrepreneurship=this.$("#emprendimiento"),this.$searchordenNotified=this.$("#visualizacion"),this.$searchordenSortby=this.$("#sortby"),this.$searchordenScoring=this.$("#scoring"),this.$searchordenSortby_2=this.$("#sortby_2"),this.$searchordenScoring_2=this.$("#scoring_2"),this.renderAldea();break;default:this.$("#grid-container").html(this.templateProgramEntity(this.model.toJSON())),this.$searchordenNumber=this.$("#number_register"),this.$searchordenEmail=this.$("#email"),this.$searchordenEntrepreneurship=this.$("#emprendimiento"),this.$searchordenCity=this.$("#city"),this.renderProgramEntity()}},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger()},renderAldea:function(){var e=this;this.$gridSearchTable=this.$("#participants-search-table"),this.gridSearchTable=this.$gridSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),searching:!1,ajax:{url:t.Misc.urlFull(Route.route("convocatoria.usuario.index")),data:function(t){t.program=e.model.get("codigo_convocatoria"),t.emprendimiento=e.$searchordenEntrepreneurship.val(),t.email=e.$searchordenEmail.val(),t.phase=e.$searchordenPhase.val(),t.visualizacion=e.$searchordenNotified.val(),t.sortby=e.$searchordenSortby.val(),t.scoring=e.$searchordenScoring.val(),t.number_register=e.$searchordenNumber.val(),t.sortby_2=e.$searchordenSortby_2.val(),t.scoring_2=e.$searchordenScoring_2.val()}},columns:[{data:"numero_registro_convocatoria",name:"numero_registro_convocatoria"},{data:"nombre_entidad",name:"nombre_entidad"},{data:"nombre_usuario",name:"nombre_usuario"},{data:"fecha_registro_fase_usuario",name:"fecha_registro_fase_usuario"},{data:"nombre_fase",name:"nombre_fase"},{data:"nombre_estado",name:"nombre_estado"},{data:"total_evaluation",name:"total_evaluation"},{data:"codigo_registro_fase_usuario",name:"codigo_registro_fase_usuario"},{data:"codigo_usuario",name:"codigo_usuario"},{data:"codigo_registro_fase_usuario",name:"codigo_registro_fase_usuario"},{data:"registro_fase_documentador",name:"registro_fase_documentador"},{data:"codigo_registro_fase_usuario",name:"codigo_registro_fase_usuario"}],order:[[0,"asc"]],columnDefs:[{targets:0,width:"10%"},{targets:2,render:function(e,t,i,r){return e+" <br>"+i.correo_electronico}},{targets:7,orderable:!1,render:function(e,t,i,r){return i.visualizacion_usuario?'<a href="#" title="Desactivar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="false" data-register="'+i.codigo_registro_fase_usuario+'" data-scoring="'+i.total_evaluation+'" > <i class="fa fa-toggle-on"></i></a>':'<a href="#" title="Activar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="true" data-register="'+i.codigo_registro_fase_usuario+'" data-scoring="'+i.total_evaluation+'"> <i class="fa fa-toggle-off"></i></a>'}},{targets:8,orderable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlPlatform("encuesta/revision/"+r.url_encuesta+"/"+r.codigo_usuario_encuesta)+'" title="Ver aplicación" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-file-text"></i></a>'}},{targets:9,orderable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlPlatform("proyecto/"+r.nickname_usuario+"/convocatorias")+'" title="Ver resultado" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-tachometer"></i></a>'}},{targets:10,orderable:!1,render:function(e,i,r,o){return r.codigo_fase==t._tp.getPhases.two_challenge||r.codigo_fase==t._tp.getPhases.three_challenge?'<a href="'+t.Misc.urlFull(Route.route("convocatoria.fase.documentador.show",{documentador:r.registro_fase_documentador}))+'" title="Documentador" class="btn btn-default btn-xs"><i class="fa fa-pencil-square-o"></i></a>':""}},{targets:11,orderable:!1,render:function(e,i,r,o){return r.codigo_fase==t._tp.getPhases.three_challenge?'<a href="'+t.Misc.urlFull(Route.route("convocatoria.fase.compromiso.show",{compromiso:r.codigo_registro_fase_usuario}))+'" title="Carta Compromiso" class="btn btn-default btn-xs"><i class="fa fa-envelope"></i></a>':""}}]})},renderProgramUser:function(e){var i=this;this.$gridSearchTable=this.$("#program-user-search-table"),this.gridSearchTable=this.$gridSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),searching:!1,ajax:{url:t.Misc.urlFull(Route.route("convocatoria.usuario.index")),data:function(e){e.program=i.model.get("codigo_convocatoria"),e.email=i.$searchordenEmail.val(),e.phase=i.$searchordenPhase.val(),e.number_register=i.$searchordenNumber.val(),e.city=i.$searchordenCity.val()}},columns:[{data:"numero_registro_convocatoria",name:"numero_registro_convocatoria"},{data:"nombre_usuario",name:"nombre_usuario"},{data:"correo_electronico",name:"correo_electronico"},{data:"nombre_ciudad",name:"nombre_ciudad"},{data:"fecha_registro_fase_usuario",name:"fecha_registro_fase_usuario"},{data:"nombre_fase",name:"nombre_fase"}],order:[[0,"asc"]],columnDefs:[{targets:0,width:"10%"}]})},renderProgramEntity:function(e){var i=this;this.$gridSearchTable=this.$("#participants-search-table"),this.gridSearchTable=this.$gridSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),searching:!1,ajax:{url:t.Misc.urlFull(Route.route("convocatoria.usuario.index")),data:function(e){e.program=i.model.get("codigo_convocatoria"),e.number_register=i.$searchordenNumber.val(),e.email=i.$searchordenEmail.val(),e.emprendimiento=i.$searchordenEntrepreneurship.val(),e.city=i.$searchordenCity.val()}},columns:[{data:"numero_registro_convocatoria",name:"numero_registro_convocatoria"},{data:"nombre_entidad",name:"nombre_entidad"},{data:"nombre_usuario",name:"nombre_usuario"},{data:"nombre_ciudad",name:"nombre_ciudad"},{data:"fecha_registro_fase_usuario",name:"fecha_registro_fase_usuario"},{data:"nickname_usuario",name:"nickname_usuario"}],order:[[0,"asc"]],columnDefs:[{targets:0,width:"10%"},{targets:2,render:function(e,t,i,r){return e+" <br>"+i.correo_electronico}},{targets:5,orderable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlPlatform("proyecto/"+e)+'" title="Ver emprendimiento" class="btn btn-default btn-xs" ><i class="fa fa-file-text"></i></a>'}}]})},loadSpinner:function(){t.Misc.setSpinner(this.$gridSearchTable)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$gridSearchTable,direct:!0})},search:function(e){e.preventDefault(),this.gridSearchTable.ajax.reload()},clear:function(e){if(e.preventDefault(),this.$searchordenEmail.val(""),this.$searchordenNumber.val(""),this.model.get("codigo_orientacion_convocatoria")==t._tp.orientationProgram.user)switch(this.model.get("codigo_convocatoria")){default:this.$searchordenPhase.val("1"),this.$searchordenCity.val("")}else switch(this.model.get("codigo_convocatoria")){case t._tp.getProgram.invitation_entrepreneurs:this.$searchordenEntrepreneurship.val(""),this.$searchordenPhase.val("1"),this.$searchordenNotified.val(""),this.$searchordenSortby.val(""),this.$searchordenScoring.val(""),this.$searchordenSortby_2.val(""),this.$searchordenScoring_2.val("");break;default:this.$searchordenEntrepreneurship.val(""),this.$searchordenCity.val("")}this.gridSearchTable.ajax.reload()},onConfirm:function(i){i.preventDefault(),this.participantProgramModel=new app.ParticipantProgramModel,this.listenToOnce(this.participantProgramModel,"request",this.loadSpinner);var o={turn:e(i.currentTarget).data("turn"),codigo_registro_fase_usuario:e(i.currentTarget).data("register")},n=this;this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({parameters:{template:this.templateConfirm(this.model.toJSON()),titleConfirm:"Confirmación",onConfirm:function(){n.participantProgramModel.save(o,{patch:!0,wait:!0,success:function(i,o){t.Misc.removeSpinner({wrap:n.$el,direct:!1});var a=(o.success?"success":"alert",o.success?o.message!==r?o.message:"...":o.errors);if(_.isObject(o.errors)){var s="<ul>";e.each(o.errors,function(e,t){s+="<li>"+t[0]+"</li>"}),s+="</ul>",a=s}o.success!==r&&(o.success?(new PNotify({title:"Estado...",text:a,type:"success",addclass:"stack-custom2"}),n.gridSearchTable.ajax.reload(null,!1)):new PNotify({title:"Error!",text:a}))}})}}}),this.acceptConfirm.render()},onFilterExport:function(e){e.preventDefault(),data=t.Misc.formToJson(this.$("#form-filter-program")),data.program=this.model.get("codigo_convocatoria"),t.Misc.redirect(t.Misc.urlFull(Route.route("convocatoria.reporte.index",data)))}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramDocumenterView=Backbone.View.extend({el:"#programs-content",template:_.template(e("#program-documenter-tpl").html()||""),events:{"submit #form-documenter":"onStore"},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender","onReadyFile","onCompleteLoadFile"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.categoryProductsList=new app.CategoryProductsList,this.resultEvaluationList=new app.ResultEvaluationList;var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change:codigo_registro_fase_usuario",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e=this.model.toJSON();e.dataFilter=this.parameters.dataFilter,this.$el.html(this.template(e)),this.$wrapperCategory=this.$("#categories-list-product"),this.$wrapperResult=this.$("#result-list-evaluation"),this.$uploaderFile=this.$("#attach-file-program-documenter"),this.model.changed.codigo_registro_fase_usuario!==r&&(this.model.idAttribute="codigo_registro_fase_usuario",this.model.set({codigo_registro_fase_usuario:this.model.get("codigo_registro_fase_usuario")},{silent:!0})),this.$formDocumenter=this.$("#form-documenter"),this.referenceViews()},beforeRender:function(){},afterRender:function(){this.ready(),this.renderUploaderFile()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),"function"==typeof t.initComponent.autosizeTrigger&&t.initComponent.autosizeTrigger()},referenceViews:function(){this.categoryProductListView=new app.CategoryProductListView({el:this.$wrapperCategory,collection:this.categoryProductsList,parameters:{}}),this.categoryProductListView.render(),this.categoryProductsList.fetch({data:{register:this.model.get("codigo_registro_fase_usuario")},reset:!0}),this.resultEvaluationListView=new app.ResultEvaluationListView({el:this.$wrapperResult,collection:this.resultEvaluationList,parameters:{}}),this.resultEvaluationListView.render(),this.resultEvaluationList.fetch({data:{register:this.model.get("codigo_registro_fase_usuario")},reset:!0})},loadSpinner:function(e,i,r){e instanceof Backbone.Model&&t.Misc.setSpinner(this.$formDocumenter)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$formDocumenter,direct:!0}),this.$formDocumenter.find(":submit").removeClass("disabled")},onStore:function(i){i.preventDefault(),this.$formDocumenter.find(":submit").addClass("disabled");var o=t.Misc.formToJson(i.target);o.codigo_registro_fase_usuario=this.model.get("codigo_registro_fase_usuario"),this.model.save(o,{patch:!0,wait:!0,success:function(t,i){var o=(i.success?"success":"alert",i.success?i.message!==r?i.message:"...":i.errors);if(_.isObject(i.errors)){var n="<ul>";e.each(i.errors,function(e,t){n+="<li>"+t[0]+"</li>"}),n+="</ul>",o=n}i.success!==r&&(i.success?new PNotify({title:"Estado...",text:o,type:"success",addclass:"stack-custom2"}):new PNotify({title:"Error!",text:o}))}})},renderUploaderFile:function(){var i=this;this.$uploaderFile.fineUploader({debug:!1,template:"qq-attachments-template",request:{inputName:"file",endpoint:t.Misc.urlFull(Route.route("adjunto.documentador.index")),customHeaders:{"X-CSRF-TOKEN":e('meta[name="csrf-token"]').attr("content"),"X-XSRF-TOKEN":t.Misc.getCsrf().getCookie("XSRF-TOKEN")},params:{_token:e('meta[name="csrf-token"]').attr("content"),codigo_registro_fase_usuario:this.model.get("codigo_registro_fase_usuario")}},thumbnails:{placeholders:{waitingPath:t.Misc.urlFull("img/waiting-generic.png"),notAvailablePath:t.Misc.urlFull("img/not_available-generic.png")}},autoUpload:!0,multiple:!1,validation:{allowedExtensions:["pdf"],itemLimit:0,stopOnFirstInvalidFile:!1,sizeLimit:8388608},callbacks:{onSubmitted:i.onReadyFile,onComplete:i.onCompleteLoadFile,onStatusChange:function(e,r,o){o==qq.status.UPLOAD_SUCCESSFUL&&t.setTimeout(function(){var t=i.$uploaderFile.fineUploader("getItemByFileId",e);i.itemWasLoaded(t,{direccion_adjunto:i.model.get("adjunto_carta_notificacion").direccion_adjunto})},500)}},dragAndDrop:{extraDropzones:[]},text:{fileInputTitle:"Carga un archivo",failUpload:"La carga falló",paused:"Pausado",waitingForResponse:"Procesando..."},showMessage:function(e){return t.Misc.alertDialog({text:e})},showConfirm:function(e){var i=new qq.Promise;return t.Misc.confirmDialog({text:e,onConfirm:function(e,t){return i.success(t)},onCancel:function(){return i.failure()}}),i},showPrompt:function(e,i){var r=new qq.Promise;return t.Misc.promptDialog({text:e,prompt_default:i,onConfirm:function(e,t){return r.success(t)},onCancel:function(){return r.failure("")}}),r}}),_.isEmpty(this.model.get("adjunto_carta_notificacion"))||this.$uploaderFile.fineUploader("addInitialFiles",[this.model.get("adjunto_carta_notificacion")])},onReadyFile:function(e,t){this.ready()},onCompleteLoadFile:function(e,t,i){var r=this.$uploaderFile.fineUploader("getItemByFileId",e);this.$uploaderFile.fineUploader("setUuid",e,i.uuid),this.itemWasLoaded(r,i)},itemWasLoaded:function(e,t){e.find(".preview-link").attr("href",t.direccion_adjunto)}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramItemView=Backbone.View.extend({tagName:"li",template:_.template(e("#program-list-tpl").html()||""),templateConfirm:_.template(e("#confirm-program-tpl").html()||""),events:{"click .danger":"onModalConfirm","click .success":"onModalConfirm"},parameters:{dataFilter:{}},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this},onModalConfirm:function(i){i.preventDefault();var o=this,n={change_state:!0};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){this.model.save(n,{wait:!0,patch:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};confCrop=e.extend({},o.configAlert,l),n.success!==r&&(n.success?t.Misc.showAlertBox(confCrop):t.Misc.showAlertBox(confCrop))}})}}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramListView=Backbone.View.extend({el:"#programs-content",templateResultCount:_.template(e("#browse-result-count-tpl").html()||""),events:{},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.$formFilter=this.$("#form-program-filter"),this.$postsWrap=this.$("#list-content-article"),this.$wrapPagination=this.$(".wrap-pagination"),this.$blockFiltersMenu=this.$("#content-form-program-filter"),this.$wrapPagination.each(function(t,r){var o=new app.Paginator({className:"right pagination tablet-text-right",collection:i.collection,parameters:{nameForm:"#form-filters-marketplace",data:i.parameters.dataFilter}});e(r).html(o.render().el)}.bind(this)),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"reset",this.render),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.on("getdata",this.getFirstData),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e=this;this.$blockFiltersMenu.each(function(t,i){new app.FilterData({el:i,collection:e.collection,parameters:{nameForm:e.$formFilter,callBackFilter:function(t){app.AppRouter.navigate(Route.route("convocatoria.index",t),{trigger:!1,replace:!0}),e.getFirstData(t,!0)},dataFilter:_.extend({},e.parameters.dataFilter)}})})},getFirstData:function(e,t){e||(e={}),t||(t=!1),t?this.parameters.dataFilter=e:_.extend(this.parameters.dataFilter,e),this.collection.getFirstPage({reset:!0,data:_.clone(this.parameters.dataFilter)}),this.pageOld=this.collection.state.currentPage},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.select2Trigger&&t.initComponent.select2Trigger(),"function"==typeof t.initComponent.datepickerTrigger&&t.initComponent.datepickerTrigger(),"function"==typeof t.initComponent.configEllipsis&&t.initComponent.configEllipsis()},addOne:function(e){var t=new app.ProgramItemView({model:e,parameters:{dataFilter:this.parameters.dataFilter}});this.$postsWrap.append(t.render().el),this.collection.indexOf(e)+1>=this.collection.length&&this.ready()},addAll:function(){this.$postsWrap.html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(){t.Misc.setSpinner(this.$postsWrap)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$postsWrap,direct:!1}),t.Misc.removeSpinner({wrap:this.$postsWrap}),this.resultCount(this.collection.state)},resultCount:function(e){if(this.collection instanceof Backbone.PageableCollection){var t=this.collection.state.currentPage<=this.collection.state.firstPage?1:this.collection.state.currentPage*this.collection.state.pageSize+1,i=(this.collection.state.firstPage?this.collection.state.currentPage:this.collection.state.currentPage+1)*this.collection.state.pageSize;this.$(".wrap-result-count").html(this.templateResultCount({from:t,to:i>this.collection.state.totalRecords?this.collection.state.totalRecords:i,totalRecords:this.collection.state.totalRecords}))}},onOrdering:function(t){var i=e(t.target).find("option:selected").val();this.trigger("getdata",{orderBy:i})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramPhasesItemView=Backbone.View.extend({tagName:"li",className:"dd-item dd3-item",templatePhases:_.template(e("#item-phases-tpl").html()||""),templateConfirm:_.template(e("#phase-active-tpl").html()||""),events:{"click .edit-phase":"onEdit","click .active-phase":"onModalConfirm","click .inactive-phase":"onModalConfirm"},parameters:{template:"templatePhases"},initialize:function(e){e!==r&&_.isObject(e.parameters)&&(this.parameters=_.extend({},this.parameters,e.parameters)),this.$el.data("codigo_fase",this.model.get("codigo_fase")),this.$el.data("orden_fase",this.model.get("orden_fase")),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return this.$el.html(this[this.parameters.template](e)),this},onEdit:function(e){e.preventDefault(),this.programPhasesWindow=new app.ProgramPhasesWindow({model:this.model,parameters:{data:{codigo_fase:this.model.get("codigo_fase")}}}),this.programPhasesWindow.render()},onModalConfirm:function(i){i.preventDefault(),i.stopPropagation();var o=this,n={change_state:!0};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){this.model.save(n,{wait:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};confCrop=e.extend({},o.configAlert,l),n.success!==r&&(n.success?t.Misc.showAlertBox(confCrop):t.Misc.showAlertBox(confCrop))}})}}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ProgramPhasesListView=Backbone.View.extend({template:_.template(e("#item-phases-tpl").html()||""),events:{"change .dd":"onGetNestable","click #add-program-phase":"onModalProgramPhases"},parameters:{dataFilter:{}},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters));var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.configAlert={wrapper:"#main-wrap",closeTime:2e4,speedOpen:500,speedClose:500},this.listenTo(this.collection,"change",this.render),this.listenTo(this.collection,"add",this.addPhase),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.$wrapperPhases=this.$("#nestable"),this.referenceViews()},ready:function(){"function"==typeof t.initComponent.configNestable&&t.initComponent.configNestable(),"function"==typeof t.initComponent.validateForm&&t.initComponent.validateForm(),"function"==typeof t.initComponent.configEllipsis&&t.initComponent.configEllipsis()},beforeRender:function(){},afterRender:function(){},addPhase:function(e){var t=new app.ProgramPhasesItemView({model:e,parameters:_.extend(this.parameters,{template:"templatePhases"})});this.$wrapperPhases.find("ol").append(t.render().el)},addAll:function(){this.$wrapperPhases.html(""),this.collection.forEach(this.addPhase,this)},referenceViews:function(){},loadSpinner:function(){t.Misc.setSpinner(this.$wrapperPhases);
},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1})},onGetNestable:function(i){var o=this,n=e(i.target).nestable("serialize");_.each(n,function(e,t){e.orden_fase=t+1}),e.post(t.Misc.urlFull(Route.route("convocatoria.fase.orden")),{_token:e("meta[name=csrf-token]").attr("content"),data:n}).success(function(e){t.Misc.removeSpinner({wrap:o.$el,direct:!1}),e.success!==r&&(e.success?(t.Misc.showAlertBox({text:e.message,type:"success",closeTime:5e3}),o.collection.set(n,{merge:!0,add:!1,remove:!1})):(t.Misc.showAlertBox({text:e.errors,type:"alert",closeTime:5e3}),o.addAll()))})},onModalProgramPhases:function(e){e.preventDefault(),this.phaseModel=new app.PhaseModel,this.listenToOnce(this.phaseModel,"change:codigo_convocatoria",function(e){this.collection.add(e)}),this.programPhasesWindow=new app.ProgramPhasesWindow({model:this.phaseModel,parameters:{data:{codigo_convocatoria:this.model.get("codigo_convocatoria")}}}),this.programPhasesWindow.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ResultEvaluationItemView=Backbone.View.extend({tagName:"tr",template:_.template(e("#result-evaluation-item-tpl").html()||""),events:{},parameters:{dataFilter:{}},initialize:function(e){_.isObject(e.parameters)&&_.extend(this.parameters,e.parameters),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return e.dataFilter=this.parameters.dataFilter,this.$el.html(this.template(e)),this},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!1})},remove:function(){this.$el.fadeOut("slow",function(){e(this).remove()})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.ResultEvaluationListView=Backbone.View.extend({tagName:"ul",events:{},parameters:{},initialize:function(e){_.isObject(e.parameters)&&_.extend(this.parameters,e.parameters),this.listenTo(this.collection,"add",this.addOne),this.listenTo(this.collection,"reset",this.addAll),this.listenTo(this.collection,"request",this.loadSpinner),this.listenTo(this.collection,"sync",this.responseServer),this.listenTo(this.collection,"all",this.render)},render:function(){return this.$noResults=this.$(".no-results-filter"),this},addOne:function(e){var t=new app.ResultEvaluationItemView({model:e,parameters:{dataFilter:this.parameters.dataFilter}});this.$el.find("tbody").append(t.render().el)},addAll:function(){this.$el.find("tbody").html(""),this.collection.forEach(this.addOne,this)},loadSpinner:function(e,i,r){t.Misc.setSpinner(this.$("table"))},responseServer:function(e,i,r){e instanceof Backbone.Collection&&!e.length?this.$noResults.fadeIn("fast"):this.$noResults.css("display","none"),t.Misc.removeSpinner({wrap:this.$("table"),direct:!1})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.RoleCreateEditView=Backbone.View.extend({el:"#programs-content",events:{"submit #form-role":"addRole"},parameters:{codigo_convocatoria:null},initialize:function(t){_.bindAll(this,"beforeRender","render","afterRender"),t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.configAlert={wrapper:"#main-wrap",closeTime:6e3,speedOpen:500,speedClose:500};var i=this;this.render=_.wrap(this.render,function(e){return i.trigger("beforeRender"),e(),i.trigger("afterRender"),i}),this.listenTo(this.model,"change:id",this.render),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){this.referenceViews()},beforeRender:function(){},afterRender:function(){},ready:function(){},referenceViews:function(){},loadSpinner:function(){t.Misc.setSpinner(this.$el)},addRole:function(e){e.preventDefault();var i=t.Misc.formToJson(e.target);this.model.save(i,{wait:!0,patch:!0})},responseServer:function(i,o,n){t.Misc.removeSpinner({wrap:this.$el,direct:!1});var a=o.success?"success":"alert",s=o.success?o.message!==r?o.message:"...":o.errors;if(_.isObject(o.errors)){var c="<ul>";e.each(o.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};if(_.extend(this.configAlert,l),o.success!==r){if(!o.success)return t.Misc.showAlertBox(this.configAlert),!1;t.Misc.showAlertBox(this.configAlert),t.Misc.redirect(app.AppRouter.navigate(Route.route("rol.edit",{rol:this.model.get("id")})))}}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.RoleListView=Backbone.View.extend({el:"#role-content",template:_.template(e("#role-list-tpl").html()||""),templateConfirm:_.template(e("#confirm-role-tpl").html()||""),events:{"click .btn-search":"search","click .btn-clear":"clear","click .success":"onModalConfirm","click .danger":"onModalConfirm"},parameters:{dataFilter:{}},initialize:function(e){this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e={};this.$el.html(this.template(e)),this.$roleListSearchTable=this.$("#role-list-search-table"),this.$searchNombre=this.$("#title"),this.$searchState=this.$("#codigo_estado"),this.$formFilters=this.$("#form-role-filter"),this.referenceViews()},referenceViews:function(){var i=this;this.roleListSearchTable=this.$roleListSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("rol.index")),data:function(e){e.title=i.$searchNombre.val(),e.codigo_estado=i.$searchState.val()}},columns:[{data:"title",name:"title"},{data:"description",name:"description"}],order:[[0,"asc"]],columnDefs:[{targets:2,width:"5%",orderable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlFull(Route.route("rol.edit",{rol:r.id}))+'" title="Editar rol" class="btn btn-default btn-xs primary"><i class="glyphicon glyphicon-pencil blue"></i></a><a title="Inactivar rol" data-id="'+r.id+'" class="btn btn-default btn-xs success"><i class="glyphicon glyphicon-ok green"></i></a>'}}],fnRowCallback:function(i,r){r.codigo_estado==t._tp.getState.inactive&&(e(i).find(".green").attr("class","glyphicon glyphicon-remove red"),e(i).find(".success").attr("title","Activar rol")),r.codigo_estado==t._tp.getState.active&&e(i).find(".red").attr("class","glyphicon glyphicon-ok green")}})},loadSpinner:function(){t.Misc.setSpinner(this.$gridSearchTable)},search:function(e){e.preventDefault(),this.roleListSearchTable.ajax.reload()},clear:function(e){e.preventDefault(),this.$searchNombre.val(""),this.roleListSearchTable.ajax.reload()},onModalConfirm:function(i){i.preventDefault(),this.roleModel=new app.RoleModel,this.listenToOnce(this.roleModel,"request",this.loadSpinner);var o=this,n={id:e(i.currentTarget).data("id"),change_state:!0};this.acceptConfirm instanceof Backbone.View&&(this.acceptConfirm.stopListening(),this.acceptConfirm.undelegateEvents()),this.acceptConfirm=new app.ConfirmWindow({parameters:{template:this.templateConfirm,titleConfirm:"Confirmación",onConfirm:function(){o.roleModel.save(n,{wait:!0,patch:!0,success:function(i,n){t.Misc.removeSpinner({wrap:o.$el,direct:!1});var a=n.success?"success":"alert",s=n.success?n.message!==r?n.message:"...":n.errors;if(_.isObject(n.errors)){var c="<ul>";e.each(n.errors,function(e,t){c+="<li>"+t[0]+"</li>"}),c+="</ul>",s=c}var l={text:s,type:a};confCrop=e.extend({},o.configAlert,l),n.success!==r&&(n.success?(t.Misc.showAlertBox(confCrop),o.roleListSearchTable.ajax.reload(null,!1)):t.Misc.showAlertBox(confCrop))}})}}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.SurveyView=Backbone.View.extend({el:"#surveys-content",template:_.template(e("#survey-detail-tpl").html()||""),events:{},parameters:{},initialize:function(t){t.parameters!==r&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.listenTo(this.model,"change:codigo_encuesta",this.render),this.listenTo(this.model,"sync",this.responseServer)},render:function(){var e=this.model.toJSON();this.$el.html(this.template(e))},loadSpinner:function(){t.Misc.setSpinner(this.$el)},responseServer:function(e,i,r){t.Misc.removeSpinner({wrap:this.$el,direct:!0})}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.UserDetailView=Backbone.View.extend({el:"#user-content",templateMultiSelect:_.template(e("#multiselect-tpl").html()||""),events:{},parameters:{userCode:""},initialize:function(e){_.isObject(e)&&e.parameters&&(this.parameters=_.extend({},this.parameters,e.parameters));this.listenTo(this.collection,"reset",this.render)},render:function(){var e={};e.codigo_usuario=this.parameters.userCode,e.roles=this.collection.toJSON(),this.$("#multiple-select").html(this.templateMultiSelect(e)),this.referenceViews(),this.ready()},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.multiselectTrigger&&t.initComponent.multiselectTrigger()},referenceViews:function(){},loadSpinner:function(){t.Misc.setSpinner(this.$gridSearchTable)}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.UserListView=Backbone.View.extend({el:"#user-content",template:_.template(e("#user-list-tpl").html()||""),events:{"click .btn-search":"search","click .btn-clear":"clear","click .data-export":"onFilterExport","click .active-product":"onConfirm"},parameters:{dataFilter:{}},initialize:function(e){this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e={};this.$el.html(this.template(e)),this.$userListSearchTable=this.$("#user-list-search-table"),this.$searchNombre=this.$("#nombre_usuario"),this.$searchNickname=this.$("#nickname_usuario"),this.$searchEmail=this.$("#correo_electronico"),this.$searchCity=this.$("#codigo_ciudad"),this.$formFilters=this.$("#form-user-filter"),this.referenceViews()},referenceViews:function(){var e=this;this.userListSearchTable=this.$userListSearchTable.DataTable({dom:"<'row'<'col-sm-5'i><'col-sm-7'p>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",processing:!0,serverSide:!0,language:t.Misc.dataTableES(),ajax:{url:t.Misc.urlFull(Route.route("usuario.index")),data:function(t){t.nombre_usuario=e.$searchNombre.val(),t.nickname_usuario=e.$searchNickname.val(),t.correo_electronico=e.$searchEmail.val(),t.nombre_ciudad=e.$searchCity.val()}},columns:[{data:"nombre_usuario",name:"nombre_usuario"},{data:"nickname_usuario",name:"nickname_usuario"},{data:"correo_electronico",name:"correo_electronico"},{data:"fecha_nacimiento_usuario",name:"fecha_nacimiento_usuario"},{data:"ciudad",name:"ciudad"},{data:"fecha_aceptacion_terminos",name:"fecha_aceptacion_terminos"}],order:[[1,"desc"]],columnDefs:[{targets:0,orderable:!1,render:function(e,i,r,o){return'<a href="'+t.Misc.urlFull(Route.route("usuario.show",{usuario:r.codigo_usuario}))+'" title="Ver usuario" style="color:#3FC1A5">'+r.nombre_usuario+"</a>"}}],fnRowCallback:function(e,t){}})},search:function(e){e.preventDefault(),this.userListSearchTable.ajax.reload()},clear:function(e){e.preventDefault(),this.$searchNombre.val(""),this.$searchEmail.val(""),this.$searchNickname.val(""),this.$searchCity.val(""),this.userListSearchTable.ajax.reload()},onFilterExport:function(e){e.preventDefault(),data=t.Misc.formToJson(this.$formFilters),t.Misc.redirect(t.Misc.urlFull(Route.route("usuario.exportar.excel",data)))}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.EditSaleAgreementView=Backbone.View.extend({el:"#wrapper-render-agreement",template:_.template(e("#marketplace-agreement-edit-tpl").html()||""),templateActionsBtn:_.template(e("#btn-actions-agreement-purchase-tpl").html()||""),events:{"click #add-agreement-activity":"onAddActivity","click #add-agreement-deliverable":"onAddDeliverable","click #add-agreement-adviser":"onAddAdviser","click #add-agreement-businessman":"onAddMember","click #enviar-revision":"onSendReviewAgreement","click #confirmar":"onConfirmAgreement","click #confirm-sale-agreement":"onConfirm","change #descripcionagreement":"onChangeField","change #resultadosagreement":"onChangeField"},parameters:{sale:null,tab:""},initialize:function(i){_.bindAll(this,"beforeRender","render","afterRender"),!_.isUndefined(i)&&_.isObject(i.parameters)&&(this.parameters=e.extend({},this.parameters,i.parameters)),this.activitiesList=new(Backbone.Collection.extend({url:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.actividad.index")),model:Backbone.Model.extend({idAttribute:"codigo_actividad_acuerdo",urlRoot:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.actividad.index"))})})),this.deliverablesList=new(Backbone.Collection.extend({url:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.entregable.index")),model:Backbone.Model.extend({idAttribute:"codigo_entregable_acuerdo",urlRoot:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.entregable.index"))})})),this.advisorsList=new(Backbone.Collection.extend({url:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.usuario.index")),model:Backbone.Model.extend({idAttribute:"codigo_usuario_acuerdo",urlRoot:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.usuario.index"))})})),this.businessmansList=new(Backbone.Collection.extend({url:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.businessman.index")),model:Backbone.Model.extend({idAttribute:"codigo_usuario_empresario",urlRoot:t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.empresario.index"))})})),this.configAlert={wrapper:"#main-wrap",closeTime:2e4,speedOpen:500,speedClose:500},this.discussionList=new app.DiscussionSaleAgreementList;var r=this;this.render=_.wrap(this.render,function(e){return r.trigger("beforeRender"),e(),r.trigger("afterRender"),r}),this.listenTo(this.model,"change:codigo_acuerdo_compra",this.render),this.listenTo(this.model,"change:codigo_estado",this.changedState),this.listenTo(this.model,"change:codigo_compra",this.getSale),this.listenTo(this.model,"change:actividad_acuerdo",this.renderActionsBtn),this.listenTo(this.model,"change:asesor_acuerdo",this.renderActionsBtn),this.listenTo(this.model,"change:entregable_acuerdo",this.renderActionsBtn),this.listenTo(this.model,"request",this.loadSpinner),this.listenTo(this.model,"sync",this.responseServer),this.listenTo(this.activitiesList,"add",this.addOneActivity),this.listenTo(this.deliverablesList,"add",this.addOneDeliverable),this.listenTo(this.advisorsList,"add",this.addOneAdviser),this.listenTo(this.businessmansList,"add",this.addOneMember),this.listenTo(this.activitiesList,"change:codigo_estado_compra",this.changeStateCars),this.listenTo(this.deliverablesList,"change:codigo_estado_compra",this.changeStateCars),this.listenTo(this.advisorsList,"change:codigo_estado_compra",this.changeStateCars),this.listenTo(this.businessmansList,"change:codigo_estado_compra",this.changeStateCars),this.on("beforeRender",this.beforeRender),this.on("afterRender",this.afterRender)},render:function(){var e=this.model.toJSON();return this.$el.html(this.template(e)),this.$formCreate=this.$("#form-edit-sale-agreement"),this.$wrapperActivities=this.$("#sale-agreement-activities"),this.$wrapperDeliverables=this.$("#sale-agreement-deliverables"),this.$wrapperAdvisors=this.$("#sale-agreement-advisors"),this.$wrapperBusinessman=this.$("#sale-agreement-businessman"),this.$actionsBtnWrap=this.$("#btn-actions-agreement-purchase"),this.renderActionsBtn(),(this.model.hasChanged("actividad_acuerdo")||this.model.hasChanged("asesor_acuerdo")||this.model.hasChanged("entregable_acuerdo")||this.model.hasChanged("empresario_acuerdo"))&&this.fillCarts(),this},renderActionsBtn:function(){var e=this.model.toJSON();e.tab=this.parameters.tab,this.$actionsBtnWrap.html(this.templateActionsBtn(e))},fillCarts:function(){this.activitiesList.reset({silent:!0}),this.deliverablesList.reset({silent:!0}),this.advisorsList.reset({silent:!0}),this.businessmansList.reset({silent:!0}),this.activitiesList.set(this.model.get("actividad_acuerdo")),this.deliverablesList.set(this.model.get("entregable_acuerdo")),this.advisorsList.set(this.model.get("asesor_acuerdo")),this.businessmansList.set(this.model.get("empresario_acuerdo"))},beforeRender:function(){},afterRender:function(){this.ready()},ready:function(){"function"==typeof t.initComponent.datepickerTrigger&&_.has(e.fn,"daterangepicker")&&t.initComponent.datepickerTrigger(),this.$(":input[data-inputmask]").inputmask()},loadSpinner:function(){t.Misc.setSpinner(this.$formCreate)},responseServer:function(i,o){var n=o.success?"success":"alert",a=o.success?o.message!==r?o.message:"":o.errors;if(_.isObject(o.errors)){var s="<ul>";e.each(o.errors,function(e,t){s+="<li>"+t[0]+"</li>"}),s+="</ul>",a=s}var c={text:a,type:n};_.extend(this.configAlert,c),t.Misc.removeSpinner({wrap:this.$el,direct:!1,callback:function(e,i,o){return function(){if(i.success!==r){if(i.success)return i.message&&t.Misc.showAlertBox(e),void((o.model.isNew()||o.model._changing)&&t.app.AppRouter.navigate(Route.route("marketplace.ventas.index"),{trigger:!0}));t.Misc.showAlertBox(e)}}}(this.configAlert,o,this)})},addOneActivity:function(e){var t=new app.SaleAgreementCarView({model:e,parameters:_.extend({template:"templateActivity"},this.parameters)});this.$wrapperActivities.append(t.render().el)},onAddActivity:function(i){i.preventDefault();var r=t.Misc.formToJson(this.$formCreate),o=_.pick(r,"desc_actividad_acuerdo","sesiones_presencial","sesiones_virtual","resp_actividad_acuerdo","fecha_inicial_actividad_acuerdo","fecha_final_actividad_acuerdo");o[r.resp_actividad_acuerdo]=!0,o.codigo_acuerdo_compra=this.model.get("codigo_acuerdo_compra"),this.validateFields(e("#fields_agreement_activities").data("parsley-group"))&&this.activitiesList.create(o,{success:function(e,i,r){i.success?(message=i.message,typeMessage="success",this.resetFields(this.$formCreate.find('[name="fields_agreement_activities"]'))):(message=i.errors.desc_actividad_acuerdo,typeMessage="error"),t.Misc.showAlertBox({title:"Información",text:message,type:typeMessage,closeTime:5e3})}.bind(this)})},addOneDeliverable:function(e){var t=new app.SaleAgreementCarView({model:e,parameters:_.extend({template:"templateDeliverable"},this.parameters)});this.$wrapperDeliverables.append(t.render().el)},onAddDeliverable:function(i){i.preventDefault();var r=t.Misc.formToJson(this.$formCreate),o=_.pick(r,"descripcion_entregable");o.codigo_acuerdo_compra=this.model.get("codigo_acuerdo_compra"),this.validateFields(e("#fields_agreement_deliverables").data("parsley-group"))&&this.deliverablesList.create(o,{success:function(e,i,r){i.success?(message=i.message,typeMessage="success",this.resetFields(this.$formCreate.find('[name="fields_agreement_deliverables"]'))):(message=i.errors.desc_actividad_acuerdo,typeMessage="error"),t.Misc.showAlertBox({title:"Información",text:message,type:typeMessage,closeTime:5e3})}.bind(this)})},addOneAdviser:function(e){var t=new app.SaleAgreementCarView({model:e,parameters:_.extend({template:"templateAdviser"},this.parameters)});this.$wrapperAdvisors.append(t.render().el)},onAddAdviser:function(i){i.preventDefault();var r=t.Misc.formToJson(this.$formCreate),o=_.pick(r,"nombre_usuario_acuerdo","cargo_usuario_acuerdo","correo_usuario_acuerdo");o.codigo_acuerdo_compra=this.model.get("codigo_acuerdo_compra"),this.validateFields(e("#fields_agreement_advisors").data("parsley-group"))&&this.advisorsList.create(o,{success:function(e,i,r){i.success?(message=i.message,typeMessage="success",this.resetFields(this.$formCreate.find('[name="fields_agreement_advisors"]'))):(message=i.errors.desc_actividad_acuerdo,typeMessage="error"),t.Misc.showAlertBox({title:"Información",text:message,type:typeMessage,closeTime:5e3})}.bind(this)})},addOneMember:function(e){var t=new app.SaleAgreementCarView({model:e,parameters:_.extend({template:"templateMember"},this.parameters)});this.$wrapperBusinessman.append(t.render().el)},onAddMember:function(i){i.preventDefault();var r=t.Misc.formToJson(this.$formCreate),o=_.pick(r,"nombre_usuario_empresario","cargo_usuario_empresario","correo_usuario_empresario");o.codigo_acuerdo_compra=this.model.get("codigo_acuerdo_compra"),this.validateFields(e("#fields_agreement_businessman").data("parsley-group"))&&this.businessmansList.create(o,{success:function(e,i,r){i.success?(message=i.message,typeMessage="success",this.resetFields(this.$formCreate.find('[name="fields_agreement_businessman"]'))):(message=i.errors.desc_actividad_acuerdo,typeMessage="error"),t.Misc.showAlertBox({title:"Información",text:message,type:typeMessage,closeTime:5e3})}.bind(this)})},resetFields:function(t){e(":input",t).not(":button, :submit, :reset, :hidden, :checkbox, :radio").val("").removeAttr(),this.ready()},validateFields:function(e){return this.$formCreate.parsley().validate({group:e,force:!0}),this.$formCreate.parsley().isValid({group:e,force:!0})},onConfirmAgreement:function(i){i.preventDefault();var r=this;this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:_.template(e("#confirm-agreement-confirm-tpl").html()||""),titleConfirm:"Confirmar acuerdo de negociación",onConfirm:function(){var e=t.Misc.formToJson(r.$formCreate);e.codigo_compra=r.model.get("codigo_acuerdo_compra"),r.model.save(e,{patch:!0,wait:!0})}}}),this.acceptConfirm.render()},onSendReviewAgreement:function(i){i.preventDefault();var r=this;this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{template:_.template(e("#send-review-agreement-confirm-tpl").html()||""),titleConfirm:"Enviar acuerdo de negociación a revisión",onConfirm:function(){var e=t.Misc.formToJson(r.$formCreate),i=_.pick(e,"_token");i.codigo_compra=r.model.get("codigo_acuerdo_compra"),i.codigo_estado=t._tp.getStateAgreement.active,r.model.save(i,{patch:!0,wait:!0})}}}),this.acceptConfirm.render()},changedState:function(e,i){this.model.get("codigo_estado")!==t._tp.getStateAgreement.active&&this.model.get("codigo_estado")!==t._tp.getStateAgreement.confirmed||t.Misc.redirect(t.Misc.urlFull(Route.route("marketplace.transacciones.acuerdo.show",{acuerdo:this.model.get("codigo_acuerdo_compra")})))},changeStateCars:function(e,t,i){e.collection===this.activitiesList&&this.model.set({codigo_estado:t,actividad_acuerdo:e.collection.toJSON()}),e.collection===this.deliverablesList&&this.model.set({codigo_estado:t,entregable_acuerdo:e.collection.toJSON()}),e.collection===this.advisorsList&&this.model.set({codigo_estado:t,asesor_acuerdo:e.collection.toJSON()}),e.collection===this.businessmansList&&this.model.set({codigo_estado:t,empresario_acuerdo:e.collection.toJSON()})},onChangeField:function(i){i.preventDefault();var r=this.model.toJSON();r.tab=this.parameters.tab;var o=t.Misc.formToJson(this.$formCreate),n=_.pick(o,"alcance_acuerdo_compra","resultados_acuerdo_compra","_token");e.trim(o.alcance_acuerdo_compra)===this.model.get("alcance_acuerdo_compra")&&e.trim(o.resultados_acuerdo_compra)===this.model.get("resultados_acuerdo_compra")||(n.codigo_compra=this.model.get("codigo_acuerdo_compra"),n.codigo_estado=t._tp.getStateAgreement.correction,this.model.save(n,{patch:!0,wait:!0}),this.$actionsBtnWrap.html(this.templateActionsBtn(r)))},onSubmitDiscussion:function(e){e.preventDefault();t.Misc.formToJson(this.$formDiscussion)}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.SaleAgreementCarView=Backbone.View.extend({tagName:"tr",templateActivity:_.template(e("#item-agreement-sale-activity-tpl").html()||""),templateDeliverable:_.template(e("#item-agreement-sale-deliverable-tpl").html()||""),templateAdviser:_.template(e("#item-agreement-sale-adviser-tpl").html()||""),templateMember:_.template(e("#item-agreement-sale-businessman-tpl").html()||""),events:{"click .remove-item-agreement":"onRemove","click #confirm-sale-agreement":"onConfirm"},parameters:{tab:"",template:"templateActivity"},initialize:function(t){!_.isUndefined(t)&&_.isObject(t.parameters)&&(this.parameters=e.extend({},this.parameters,t.parameters)),this.listenTo(this.model,"change",this.render)},render:function(){var e=this.model.toJSON();return e.tab=this.parameters.tab,this.$el.html(this[this.parameters.template](e)),this.editingView=new app.EditingView({el:this.el,model:this.model}),this},onRemove:function(i){i.preventDefault();this.acceptConfirm=new app.ConfirmWindow({model:this.model,parameters:{dataFilter:{codigo_acuerdo_compra:this.model.get("codigo_acuerdo_compra")},template:_.template(e("#remove-item-agreement-confirm-tpl").html()||""),titleConfirm:"Eliminar item de acuerdo",callBack:function(e,i){e&&(t.Misc.showAlertBox({text:i.message,type:"success",closeTime:5e3}),this.$el.fadeOut("fast",function(){this.remove()}.bind(this)))}.bind(this)}}),this.acceptConfirm.render()}})}(jQuery,this,this.document),app||(app={}),function(e,t,i,r){app.AppRouter=new(Backbone.Router.extend({routes:{"menu(/)":"getMenuMain","convocatoria(/)":"getProgramMain","convocatoria/create":"getProgramCreate","convocatoria/:convocatoria/edit":"getProgramEdit","convocatoria/:convocatoria(?*queryString)":"getProgram","convocatoria/fase/documentador/:documentador":"getDocumenter","convocatoria/fase/compromiso/:compromiso":"getCommitment","contenido(?*queryString)":"getArticleMain","contenido/create":"getArticleCreate","contenido/:article/edit":"getArticleCreate","curso(?*queryString)":"getCourseMain","curso/create":"getCourseCreate","curso/:course/edit":"getCourseEdit","evaluacion(/)":"getEvaluationMain","evaluacion/asignacion":"getAssignmentMain","evaluacion/asignacion/:asignacion":"getAssignment","evaluacion/:evaluacion(?*queryString)":"getEvaluation","marketplace(/)":"getProductMain","marketplace/transacciones(/)":"getTransactionsMain","marketplace/transacciones/acuerdo/:acuerdo":"getAgreement","marketplace/transacciones/evaluacion/:compra":"getMarketplaceEvaluation","marketplace/vouchers(/)":"getMarketplaceVouchers","marketplace/vouchers/:vouchers":"getMarketplaceVoucher","marketplace/asignaciones(/)":"getMarketplaceAssignmentsMain","marketplace/asignaciones/:assignment":"getMarketplaceAssignment","usuario(/)":"getUserMain","usuario/:usuario":"getUserDetail","rol(/)":"getRoleMain","rol/create":"getRoleCreate","rol/:rol/edit":"getRoleEdit"},initialize:function(e){this.globalView=new app.GlobalView,this.rolesUserList=new app.RolesUserList,this.programList=new app.ProgramList,this.programPhasesList=new app.ProgramPhasesList,this.articleList=new app.ArticleList,this.courseList=new app.CourseList,this.courseThemesList=new app.CourseThemeList,this.evaluationList=new app.EvaluationList,this.marketplaceVouchersView=new app.MarketplaceVouchersView,this.marketplaceAssignmentsView=new app.MarketplaceAssignmentsView},start:function(){var e={pushState:!0};"-1"!=i.domain.search("localhost|192.168.0.3")&&(e.root="/administrator/public/"),Backbone.history.start(e)},parseQueryString:function(e){var t={};return e&&_.each(_.map(decodeURI(e).split(/&/g),function(e,t){var i=e.split("="),o={};if(i.length>=1){var n=r;2==i.length&&(n=i[1]),o[i[0]]=n}return o}),function(e){_.extend(t,e)}),t},getMenuMain:function(){this.baseMenuView=new app.BaseMenuView,this.baseMenuView.render()},getDocumenter:function(e){var t={dataFilter:{}};this.documenterModel=new app.DocumenterModel,this.documenterModel.idAttribute="codigo_registro_fase_usuario",this.documenterModel.set({codigo_registro_fase_usuario:e},{silent:!0}),this.programDocumenterView instanceof Backbone.View&&(this.programDocumenterView.stopListening(),this.programDocumenterView.undelegateEvents()),this.programDocumenterView=new app.ProgramDocumenterView({model:this.documenterModel,parameters:t}),this.documenterModel.fetch()},getProgramMain:function(e){var i=this.parseQueryString(e);i.codigo_estado||(i.codigo_estado=t._tp.getState.active);var r={dataFilter:i};this.programListView instanceof Backbone.View&&(this.programListView.stopListening(),this.programListView.undelegateEvents()),this.programListView=new app.ProgramListView({collection:this.programList,parameters:r}),this.programListView.trigger("getdata")},getProgramCreate:function(){this.programModel=new app.ProgramModel,this.programCreateEditView instanceof Backbone.View&&(this.programCreateEditView.stopListening,this.programCreateEditView.undelegateEvents),this.programCreateEditView=new app.ProgramCreateEditView({model:this.programModel,parameters:{codigo_convocatoria:""}}),this.programCreateEditView.render(),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"descripcion_convocatoria"},null),i.getElementById("description-program-editor")),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"terminos_convocatoria",requiredField:!0},null),i.getElementById("terms-program-editor")),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"contenido_aceptacion_terminos",requiredField:!0},null),i.getElementById("content-acceptance-terms-editor")),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"politicas_convocatoria",requiredField:!0},null),i.getElementById("policies-program-editor"))},getProgramEdit:function(e){this.programModel=new app.ProgramModel,this.programModel.set({codigo_convocatoria:e},{silent:!0}),this.programCreateEditView instanceof Backbone.View&&(this.programCreateEditView.stopListening,this.programCreateEditView.undelegateEvents),this.programCreateEditView=new app.ProgramCreateEditView({model:this.programModel,collection:this.programPhasesList,parameters:{codigo_convocatoria:e}}),this.programPhasesList.fetch({data:{program:e}}),this.programCreateEditView.render(),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"descripcion_convocatoria"},null),i.getElementById("description-program-editor")),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"terminos_convocatoria",requiredField:!0},null),i.getElementById("terms-program-editor")),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"contenido_aceptacion_terminos",requiredField:!0},null),i.getElementById("content-acceptance-terms-editor")),ReactDOM.render(React.createElement(ProjectEditor,{content:this.programModel,formCreate:this.programCreateEditView.$formCreate,nameField:"politicas_convocatoria",requiredField:!0},null),i.getElementById("policies-program-editor"))},getProgram:function(e,t){var i=this.parseQueryString(t);i.tab||(i.tab="inscritos");var r={dataFilter:i};this.programModel=new app.ProgramModel,this.programModel.idAttribute="codigo_convocatoria",this.programModel.set({codigo_convocatoria:e},{silent:!0}),this.programDetailView instanceof Backbone.View&&(this.programDetailView.stopListening(),this.programDetailView.undelegateEvents()),this.programDetailView=new app.ProgramDetailView({model:this.programModel,parameters:r}),this.programModel.fetch()},getArticleMain:function(e){var i=this.parseQueryString(e);i.codigo_estado||(i.codigo_estado=t._tp.getState.active);var r={dataFilter:i};this.articleListView instanceof Backbone.View&&(this.articleListView.stopListening(),this.articleListView.undelegateEvents()),this.articleListView=new app.ArticleListView({collection:this.articleList,parameters:r}),this.articleListView.trigger("getdata")},getArticleCreate:function(e){this.articleModel=new app.ArticleModel,this.articleModel.set({codigo_contenido:e},{silent:!0}),this.articleCreateEditView instanceof Backbone.View&&(this.articleCreateEditView.stopListening,this.articleCreateEditView.undelegateEvents),this.articleCreateEditView=new app.ArticleCreateEditView({
model:this.articleModel,parameters:{codigo_contenido:e}}),this.articleCreateEditView.render(),ReactDOM.render(React.createElement(ProjectEditor,{content:this.articleModel,formCreate:this.articleCreateEditView.$formCreate,nameField:"texto_contenido"},null),i.getElementById("article-project-editor"))},getCourseMain:function(e){var i=this.parseQueryString(e);i.codigo_estado||(i.codigo_estado=t._tp.getState.active);var r={dataFilter:i};this.courseListView instanceof Backbone.View&&(this.courseListView.stopListening(),this.courseListView.undelegateEvents()),this.courseListView=new app.CourseListView({collection:this.courseList,parameters:r}),this.courseListView.trigger("getdata")},getCourseCreate:function(){this.courseModel=new app.CourseModel,this.courseCreateEditView=new app.CourseCreateEditView({model:this.courseModel,parameters:{codigo_curso:""}}),this.courseCreateEditView.render()},getCourseEdit:function(e){this.courseModel=new app.CourseModel,this.courseModel.set({codigo_curso:e},{silent:!0}),this.courseThemesList.fetch({data:{course:e}}),this.courseCreateEditView=new app.CourseCreateEditView({model:this.courseModel,collection:this.courseThemesList,parameters:{codigo_curso:e}}),this.courseCreateEditView.render()},getEvaluationMain:function(){this.evaluationListView instanceof Backbone.View&&(this.evaluationListView.stopListening(),this.evaluationListView.undelegateEvents()),this.evaluationListView=new app.EvaluationListView({parameters:""}),this.evaluationListView.render()},getEvaluation:function(e,t){this.evaluationModel=new app.EvaluationModel,this.evaluationModel.idAttribute="codigo_evaluacion_emprendimiento",this.evaluationModel.set({codigo_evaluacion_emprendimiento:e},{silent:!0}),this.evaluationDetailView instanceof Backbone.View&&(this.evaluationDetailView.stopListening(),this.evaluationDetailView.undelegateEvents()),this.evaluationDetailView=new app.EvaluationDetailView({model:this.evaluationModel,parameters:""}),this.evaluationModel.fetch()},getAssignmentMain:function(){this.assignmentListView instanceof Backbone.View&&(this.assignmentListView.stopListening(),this.assignmentListView.undelegateEvents()),this.assignmentListView=new app.AssignmentListView({parameters:""}),this.assignmentListView.render()},getAssignment:function(e){this.evaluationAssignmentModel=new app.EvaluationAssignmentModel,this.evaluationAssignmentModel.idAttribute="codigo_registro_fase_usuario",this.evaluationAssignmentModel.set({codigo_registro_fase_usuario:e},{silent:!0}),this.assignmentDetailView instanceof Backbone.View&&(this.assignmentDetailView.stopListening(),this.assignmentDetailView.undelegateEvents()),this.assignmentDetailView=new app.AssignmentDetailView({model:this.evaluationAssignmentModel}),this.evaluationAssignmentModel.fetch()},getProductMain:function(){this.MarketplaceListView instanceof Backbone.View&&(this.MarketplaceListView.stopListening(),this.MarketplaceListView.undelegateEvents()),this.MarketplaceListView=new app.MarketplaceListView,this.MarketplaceListView.render()},getTransactionsMain:function(){this.marketplaceTransactionListView instanceof Backbone.View&&(this.marketplaceTransactionListView.stopListening(),this.marketplaceTransactionListView.undelegateEvents()),this.marketplaceTransactionListView=new app.MarketplaceTransactionListView({parameters:""}),this.marketplaceTransactionListView.render()},getAgreement:function(e){var t={dataFilter:{}};this.agreementModel=new app.AgreementModel,this.agreementModel.idAttribute="codigo_acuerdo_compra",this.agreementModel.set({codigo_acuerdo_compra:e},{silent:!0}),this.agreementView instanceof Backbone.View&&(this.agreementView.stopListening(),this.agreementView.undelegateEvents()),this.agreementView=new app.AgreementView({model:this.agreementModel,parameters:t}),this.agreementModel.fetch()},getCommitment:function(e){var t={dataFilter:{}};this.commitmentModel=new app.CommitmentModel,this.commitmentModel.idAttribute="codigo_registro_fase_usuario",this.commitmentModel.set({codigo_registro_fase_usuario:e},{silent:!0}),this.programCommitmentView instanceof Backbone.View&&(this.programCommitmentView.stopListening(),this.programCommitmentView.undelegateEvents()),this.programCommitmentView=new app.ProgramCommitmentView({model:this.commitmentModel,parameters:t}),this.commitmentModel.fetch()},getUserMain:function(){this.userListView instanceof Backbone.View&&(this.userListView.stopListening(),this.userListView.undelegateEvents()),this.userListView=new app.UserListView,this.userListView.render()},getUserDetail:function(e){this.userDetailView instanceof Backbone.View&&(this.userDetailView.stopListening(),this.userDetailView.undelegateEvents()),this.userDetailView=new app.UserDetailView({collection:this.rolesUserList,parameters:{userCode:e}}),this.rolesUserList.fetch({data:{user:e},reset:!0})},getRoleMain:function(){this.roleListView instanceof Backbone.View&&(this.roleListView.stopListening(),this.roleListView.undelegateEvents()),this.roleListView=new app.RoleListView,this.roleListView.render()},getRoleCreate:function(){this.roleModel=new app.RoleModel,this.roleCreateEditView=new app.RoleCreateEditView({model:this.roleModel,parameters:{id:""}}),this.roleCreateEditView.render()},getRoleEdit:function(e){this.roleModel=new app.RoleModel,this.roleModel.set({id:e},{silent:!0}),this.roleCreateEditView=new app.RoleCreateEditView({model:this.roleModel,parameters:{id:e}}),this.roleCreateEditView.render()},getMarketplaceEvaluation:function(e){this.evaluationPurchaseModel=new app.EvaluationPurchaseModel,this.evaluationPurchaseModel.idAttribute="codigo_compra",this.evaluationPurchaseModel.set({codigo_compra:e},{silent:!0}),this.marketplaceEvaluationView instanceof Backbone.View&&(this.marketplaceEvaluationView.stopListening(),this.marketplaceEvaluationView.undelegateEvents()),this.marketplaceEvaluationView=new app.MarketplaceEvaluationView({model:this.evaluationPurchaseModel}),this.evaluationPurchaseModel.fetch()},getMarketplaceAssignmentsMain:function(){this.marketplaceAssignmentsView.render()},getMarketplaceAssignment:function(e){this.MarketplaceAssignmentView=new app.MarketplaceAssignmentDetailView({parameters:{codigo_registro_fase:e}}),this.MarketplaceAssignmentView.render()},getMarketplaceVouchers:function(){this.marketplaceVouchersView.render()},getMarketplaceVoucher:function(e){this.MarketplaceVoucherView=new app.MarketplaceVoucherDetailView({parameters:{codigo_detalle_voucher:e}}),this.MarketplaceVoucherView.render()}}))}(jQuery,this,this.document);var app=app||{};!function(e,t,i,r){var o=function(){e.ajaxSetup({cache:!1,headers:{"X-CSRF-TOKEN":e('meta[name="csrf-token"]').attr("content")}})};o.prototype={initialize:function(){this.initApp(),this.select2Trigger(),this.datepickerTrigger(),this.autosizeTrigger(),this.icheckTrigger(),this.validateForm(),this.editingForm(),this.configSidemenu(),this.disabledButton(),this.configEllipsis(),this.configCollapse(),this.configNestable(),this.spinnerTrigger(),this.multiselectTrigger()},initApp:function(){t.app.AppRouter.start()},icheckTrigger:function(){var t={"table input[type=checkbox], table input[type=radio]":{checkboxClass:"icheckbox_flat-green",radioClass:"iradio_flat-green"},"input.flat":{checkboxClass:"icheckbox_flat-green",radioClass:"iradio_flat-green"}};for(var i in t)e(i).each(function(o,n){var a=e(n);a.data("iCheck")==r&&a.iCheck(t[i])})},select2Trigger:function(){var t={".choice-select":{language:"es",placeholder:"Seleccione una opción"},".choice-select-deselect":{language:"es",placeholder:"Seleccione una opción",allowClear:!0},".choice-select-no-single":{},".choice-select-multiple":{},".choice-select-autocomplete":{language:"es",placeholder:"Seleccione una opción",ajax:{delay:250,data:function(t){return{q:t.term,page:t.page,denied:e(this).data("denied"),lang:e(this).data("lang")}},processResults:function(e,t){return t.page=t.page||1,{results:e,pagination:{more:30*t.page<e.total_count}}},escapeMarkup:function(e){return e},cache:!0,minimumInputLength:1}}};for(var i in t)e(i).each(function(o,n){var a=e(n);if(a.data("select2")==r&&(a.select2(t[i]),a.on("select2:open",function(t){var i=e(t.target),r=i.next(".select2-container").css("width");e(".select2-dropdown").css("min-width",r)}),".choice-select-autocomplete"==i)){var s=a.data("initial-value"),c=null;if(s){var l=a.data("select2").dataAdapter.ajaxOptions;c=e("<option selected>Loading...</option>").val(s),a.append(c).trigger("change"),e.get(l.url,{id:s},function(e){c.text(e[0].text).val(e[0].id),c.removeData(),a.trigger("change")})}}})},datepickerTrigger:function(){var t={".datepicker":{startDate:new Date,singleDatePicker:!0,autoUpdateInput:!1,locale:{format:"YYYY-MM-DD",cancelLabel:"Clear"}}};e(".datepicker").on("apply.daterangepicker",function(t,i){e(this).val(i.startDate.format("YYYY-MM-DD"))}),e(".datepicker").on("cancel.daterangepicker",function(t,i){e(this).val("")});for(var i in t)e(i).each(function(o,n){var a=e(n);a.data("daterangepicker")===r&&(a.daterangepicker(t[i]),a.on("apply.daterangepicker",function(e,t){a.parsley().validate()}))})},autosizeTrigger:function(){autosize(e(".resizable_textarea"))},validateForm:function(){if(_.extend(validator.message,{invalid:"campo incorrecto",empty:"campo obligatorio",min:"el campo es muy corto",max:"el campo es muy largo",number_min:"demasiado bajo",number_max:"demasiado alto",url:"URL incorrecta",number:"no es un numero",email:"dirección de email incorrecta",email_repeat:"los emails no coinciden",password_repeat:"las contraseñas no coinciden",repeat:"no coincide",complete:"El campo no esta completo",select:"por favor seleccione una opción"}),e(i).on("blur","form:not([data-parsley-validate]) input[required], form:not([data-parsley-validate]) input.optional, form:not([data-parsley-validate]) select.required",validator.checkField).on("change","form:not([data-parsley-validate]) select.required",validator.checkField).on("keypress","form:not([data-parsley-validate]) input[required][pattern]",validator.checkField),e(i).on("keyup blur",".multi.required input",function(){validator.checkField.apply(e(this).siblings().last()[0])}),_.has(e.fn,"parsley")){t.Parsley.options.excluded="input[type=button], input[type=submit], input[type=reset], :not([name])",t.Parsley.options.inputs="input, textarea, select, input[type=hidden], :hidden",e.listen("parsley:field:validate",function(e){var t=e.$element.closest("form");r(t)}),e(i).on("click","form:submit",function(t){var i=e(t.target).closest("form");i.parsley().validate(),r(i)}).on("blur","form input[required], form textarea[required], form select[required]",function(t){var i=e(t.target);i.parsley().validate()}).on("change","form select[required]",function(t){var i=e(t.target);i.parsley().validate()}).on("keypress","form input[required][pattern]",function(t){var i=e(t.target);i.parsley().validate()});var r=function(t){!0===t.parsley().isValid()?(e(".bs-callout-info").removeClass("hidden"),e(".bs-callout-warning").addClass("hidden")):(e(".bs-callout-info").addClass("hidden"),e(".bs-callout-warning").removeClass("hidden"))};try{hljs.initHighlightingOnLoad()}catch(o){}}},wysiwygTrigger:function(){function r(){var t=["Serif","Sans","Arial","Arial Black","Courier","Courier New","Comic Sans MS","Helvetica","Impact","Lucida Grande","Lucida Sans","Tahoma","Times","Times New Roman","Verdana"],r=e("[title=Font]").siblings(".dropdown-menu");if(e.each(t,function(t,i){r.append(e('<li><a data-edit="fontName '+i+'" style="font-family:\''+i+"'\">"+i+"</a></li>"))}),e("a[title]").tooltip({container:"body"}),e(".dropdown-menu input").click(function(){return!1}).change(function(){e(this).parent(".dropdown-menu").siblings(".dropdown-toggle").dropdown("toggle")}).keydown("esc",function(){this.value="",e(this).change()}),e("[data-role=magic-overlay]").each(function(){var t=e(this),i=e(t.data("target"));t.css("opacity",0).css("position","absolute").offset(i.offset()).width(i.outerWidth()).height(i.outerHeight())}),"onwebkitspeechchange"in i.createElement("input")){var o=e("#editor").offset();e(".voiceBtn").css("position","absolute").offset({top:o.top,left:o.left+e("#editor").innerWidth()-35})}else e(".voiceBtn").hide()}function o(t,i){var r="";"unsupported-file-type"===t&&(r="Unsupported format "+i),e('<div class="alert"> <button type="button" class="close" data-dismiss="alert">&times;</button><strong>File upload error</strong> '+r+" </div>").prependTo("#alerts")}r(),e("#editor").wysiwyg({fileUploadError:o}),t.prettyPrint,prettyPrint()},editingForm:function(){e(i).on("click",".editable-item .field-for-edit > p, .editable-item .field-for-edit .prepared-to-edit",function(t){t.preventDefault();var i=e(t.currentTarget);i.parents(".editable-item").addClass("editing"),i.parents(".editable-item").find(".edit-field-text").focus()}),e(i).on("click",".editable-item .edit-field-button",function(t){t.preventDefault();var i=e(t.currentTarget);i.parents(".editable-item").addClass("editing"),i.parents(".editable-item").find(".edit-field-text").focus()}),e(i).on("keydown",".field-editing .edit-field-text",function(t){if(27===t.which||"focusout"==t.type){var i=e(t.target);i.parents(".editable-item").removeClass("editing")}}),e(i).on("click",".editable-item .close-editing",function(t){t.preventDefault();var i=e(t.currentTarget);i.parents(".editable-item").removeClass("editing")})},configSidemenu:function(){Backbone&&Backbone.history&&(t.CURRENT_URL=t.Misc.urlFull(Backbone.history.fragment.split("/",2).join("/")))},disabledButton:function(){e(i).on("click focus","button.disabled, .button.disabled, a.disabled",null,function(e){return e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),!1})},configEllipsis:function(){var t={".ellipsis":{}};for(var i in t)e(i).each(function(o,n){var a=e(n);a.data("dotdotdot")==r&&a.dotdotdot(t[i])})},configCollapse:function(){e(i).on("show.bs.collapse",function(t){e(t.target).parent().find(".collaps-arrow").removeClass("fa-chevron-right"),e(t.target).parent().find(".collaps-arrow").addClass("fa-chevron-down")}),e(i).on("hide.bs.collapse",function(t){e(t.target).parent().find(".collaps-arrow").removeClass("fa-chevron-down"),e(t.target).parent().find(".collaps-arrow").addClass("fa-chevron-right")})},configNestable:function(){e(".dd").nestable()},multiselectTrigger:function(){var i,o,n=function(o,n,a){o||(o=""),a||(a="POST"),n||(n={}),e.ajax({method:a,url:o,data:{id:i,data:n},success:function(e){e.success!==r&&(e.success?t.Misc.showAlertBox({text:e.message,type:"success",closeTime:3e3}):t.Misc.showAlertBox({text:e.errors,type:"alert",closeTime:3e3}))}})},a={},s={".keepOrder":{keepOrder:!0,afterSelect:function(t){o=e("#my-select").data("add-url"),a.data_id=e("#my-select").data("id"),a.option_id=t,n(o,a)},afterDeselect:function(t){o=e("#my-select").data("remove-url"),a.data_id=e("#my-select").data("id"),a.option_id=t,method="DELETE",n(o,a,method)}},".selectableOptgroup":{selectableOptgroup:!0}};for(var c in s)e(c).each(function(t,i){var o=e(i);o.data("multiSelect")===r&&o.multiSelect(s[c])})},spinnerTrigger:function(){var t={".spinner-currency":{step:5,start:1e3,min:0,numberFormat:"C",culture:"es-CO",currency:"COP"},".spinner-quantity":{step:1,start:1,min:0,numberFormat:"n"}};for(var i in t)e(i).each(function(e,t){})}},!function(){t.copCurrencyF=wNumb({mark:",",thousand:".",decimals:0,prefix:"$",negativeBefore:"- "}),t.dolarCurrencyF=wNumb({mark:".",thousand:",",decimals:0,prefix:"USD ",negativeBefore:"- "})}(),e(function(){t.initComponent=new o,t.initComponent.initialize()})}(jQuery,this,this.document);var CURRENT_URL=window.location.href.split("?")[0],$BODY=$("body"),$MENU_TOGGLE=$("#menu_toggle"),$SIDEBAR_MENU=$("#sidebar-menu"),$SIDEBAR_FOOTER=$(".sidebar-footer"),$LEFT_COL=$(".left_col"),$RIGHT_COL=$(".right_col"),$NAV_MENU=$(".nav_menu"),$FOOTER=$("footer");$(document).ready(function(){var e=function(){$RIGHT_COL.css("min-height",$(window).height());var e=$BODY.outerHeight(),t=$BODY.hasClass("footer_fixed")?0:$FOOTER.height(),i=$LEFT_COL.eq(1).height()+$SIDEBAR_FOOTER.height(),r=e<i?i:e;r-=$NAV_MENU.height()+t,$RIGHT_COL.css("min-height",r)};$SIDEBAR_MENU.find("a").on("click",function(t){var i=$(this).parent();i.is(".active")?(i.removeClass("active active-sm"),$("ul:first",i).slideUp(function(){e()})):(i.parent().is(".child_menu")||($SIDEBAR_MENU.find("li").removeClass("active active-sm"),$SIDEBAR_MENU.find("li ul").slideUp()),i.addClass("active"),$("ul:first",i).slideDown(function(){e()}))}),$MENU_TOGGLE.on("click",function(){$BODY.hasClass("nav-md")?($SIDEBAR_MENU.find("li.active ul").hide(),$SIDEBAR_MENU.find("li.active").addClass("active-sm").removeClass("active")):($SIDEBAR_MENU.find("li.active-sm ul").show(),$SIDEBAR_MENU.find("li.active-sm").addClass("active").removeClass("active-sm")),$BODY.toggleClass("nav-md nav-sm"),e()}),$SIDEBAR_MENU.find('a[href="'+CURRENT_URL+'"]').parent("li").addClass("current-page"),$SIDEBAR_MENU.find("a").filter(function(){return this.href==CURRENT_URL}).parent("li").addClass("current-page").parents("ul").slideDown(function(){e()}).parent().addClass("active"),$(window).smartresize(function(){e()}),e(),$.fn.mCustomScrollbar&&$(".menu_fixed").mCustomScrollbar({autoHideScrollbar:!0,theme:"minimal",mouseWheel:{preventDefault:!0}})}),$(document).ready(function(){$(".collapse-link").on("click",function(){var e=$(this).closest(".x_panel"),t=$(this).find("i"),i=e.find(".x_content");e.attr("style")?i.slideToggle(200,function(){e.removeAttr("style")}):(i.slideToggle(200),e.css("height","auto")),t.toggleClass("fa-chevron-up fa-chevron-down")}),$(".close-link").click(function(){var e=$(this).closest(".x_panel");e.remove()})}),$(document).ready(function(){$('[data-toggle="tooltip"]').tooltip({container:"body"})}),$(".progress .progress-bar")[0]&&$(".progress .progress-bar").progressbar(),$(document).ready(function(){if($(".js-switch")[0]){var e=Array.prototype.slice.call(document.querySelectorAll(".js-switch"));e.forEach(function(e){new Switchery(e,{color:"#26B99A"})})}}),$(document).ready(function(){$("input.flat")[0]&&$(document).ready(function(){$("input.flat").iCheck({checkboxClass:"icheckbox_flat-green",radioClass:"iradio_flat-green"})})}),$("table input").on("ifChecked",function(){checkState="",$(this).parent().parent().parent().addClass("selected"),countChecked()}),$("table input").on("ifUnchecked",function(){checkState="",$(this).parent().parent().parent().removeClass("selected"),countChecked()});var checkState="";$(".bulk_action input").on("ifChecked",function(){checkState="",$(this).parent().parent().parent().addClass("selected"),countChecked()}),$(".bulk_action input").on("ifUnchecked",function(){checkState="",$(this).parent().parent().parent().removeClass("selected"),countChecked()}),$(".bulk_action input#check-all").on("ifChecked",function(){checkState="all",countChecked()}),$(".bulk_action input#check-all").on("ifUnchecked",function(){checkState="none",countChecked()}),$(document).ready(function(){$(".expand").on("click",function(){$(this).next().slideToggle(200),$expand=$(this).find(">:first-child"),"+"==$expand.text()?$expand.text("-"):$expand.text("+")})}),"undefined"!=typeof NProgress&&($(document).ready(function(){NProgress.start()}),$(window).load(function(){NProgress.done()})),function(e,t){var i=function(e,t,i){var r;return function(){function o(){i||e.apply(n,a),r=null}var n=this,a=arguments;r?clearTimeout(r):i&&e.apply(n,a),r=setTimeout(o,t||100)}};jQuery.fn[t]=function(e){return e?this.bind("resize",i(e)):this.trigger(t)}}(jQuery,"smartresize");
>>>>>>> 8d8aeb2701a427b4db345fef99d36c5e891d3cd0
